import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import ExcelJS from "exceljs";
import { format, getDaysInMonth } from "date-fns";

admin.initializeApp();

/**
 * Scheduled function to generate monthly Excel reports
 * Runs on the 1st of every month at 00:00
 */
export const generateMonthlyExcel = functions.pubsub
    .schedule("0 0 1 * *")
    .timeZone("Asia/Kolkata")
    .onRun(async (context) => {
        const db = admin.firestore();
        const storage = admin.storage();

        // Get previous month
        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const year = lastMonth.getFullYear();
        const month = lastMonth.getMonth() + 1;
        const monthName = format(lastMonth, "MMM-yy").toUpperCase();

        console.log(`Generating reports for ${monthName}`);

        // Get all active sites
        const sitesSnapshot = await db.collection("sites")
            .where("isActive", "==", true)
            .get();

        for (const siteDoc of sitesSnapshot.docs) {
            const site = siteDoc.data();
            const siteId = siteDoc.id;

            try {
                await generateSiteReport(db, storage, siteId, site, year, month, monthName);
                console.log(`Generated report for ${site.siteName}`);
            } catch (error) {
                console.error(`Error generating report for ${site.siteName}:`, error);
            }
        }

        return null;
    });

/**
 * HTTP function to manually generate Excel for a specific site/month
 */
export const generateExcelManual = functions.https.onCall(async (data, context) => {
    // Check authentication
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "User must be authenticated");
    }

    const { siteId, year, month } = data;

    if (!siteId || !year || !month) {
        throw new functions.https.HttpsError("invalid-argument", "Missing required parameters");
    }

    const db = admin.firestore();
    const storage = admin.storage();

    const siteDoc = await db.collection("sites").doc(siteId).get();
    if (!siteDoc.exists) {
        throw new functions.https.HttpsError("not-found", "Site not found");
    }

    const site = siteDoc.data();
    const monthName = format(new Date(year, month - 1, 1), "MMM-yy").toUpperCase();

    const downloadUrl = await generateSiteReport(db, storage, siteId, site!, year, month, monthName);

    return { success: true, downloadUrl };
});

async function generateSiteReport(
    db: admin.firestore.Firestore,
    storage: admin.storage.Storage,
    siteId: string,
    site: any,
    year: number,
    month: number,
    monthName: string
): Promise<string> {
    const workbook = new ExcelJS.Workbook();

    // Get employees for this site
    const employeesSnapshot = await db.collection("employees")
        .where("siteId", "==", siteId)
        .where("isActive", "==", true)
        .get();

    const employees = employeesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));

    // Separate by category
    const janitors = employees.filter(e => e.category === "Janitor");
    const keyPersonnel = employees.filter(e => e.category === "Key Supervisor");

    // Generate sheets
    if (janitors.length > 0) {
        await createAttendanceSheet(workbook, db, `HK ${monthName}`, janitors, site, year, month, "JANITORS");
    }

    if (keyPersonnel.length > 0) {
        await createAttendanceSheet(workbook, db, `KEY ${monthName}`, keyPersonnel, site, year, month, "KEYMAN");
    }

    // Save to buffer
    const buffer = await workbook.xlsx.writeBuffer();

    // Upload to Firebase Storage
    const fileName = `reports/${siteId}/${year}-${month.toString().padStart(2, "0")}.xlsx`;
    const file = storage.bucket().file(fileName);

    await file.save(buffer as Buffer, {
        metadata: {
            contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
    });

    // Make file publicly accessible (or use signed URL)
    const [url] = await file.getSignedUrl({
        action: "read",
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Save report metadata to Firestore
    await db.collection("monthly_reports").add({
        siteId,
        year,
        month,
        monthName,
        excelUrl: url,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return url;
}

async function createAttendanceSheet(
    workbook: ExcelJS.Workbook,
    db: admin.firestore.Firestore,
    sheetName: string,
    employees: any[],
    site: any,
    year: number,
    month: number,
    category: string
) {
    const worksheet = workbook.addWorksheet(sheetName);
    const daysInMonth = getDaysInMonth(new Date(year, month - 1));

    // Header rows
    worksheet.mergeCells("A1:F1");
    worksheet.getCell("A1").value = "AMBE SERVICE FACILITY PVT. LTD.";
    worksheet.getCell("A1").font = { bold: true, size: 14 };
    worksheet.getCell("A1").alignment = { horizontal: "center" };

    worksheet.mergeCells("A2:F2");
    worksheet.getCell("A2").value = `Site: ${site.siteName}`;
    worksheet.getCell("A2").font = { bold: true };

    worksheet.mergeCells("A3:F3");
    worksheet.getCell("A3").value = `Month: ${format(new Date(year, month - 1), "MMMM yyyy")}`;

    // Column headers
    const headerRow = 5;
    worksheet.getRow(headerRow).values = [
        "SR",
        "Biometric Code",
        "Employee Name",
        "Weekly Off",
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
        "Total Present",
        "W/O Count",
        "HD Count",
        "Total Days",
    ];

    worksheet.getRow(headerRow).font = { bold: true };
    worksheet.getRow(headerRow).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFD3D3D3" },
    };

    // Fetch attendance data
    const startDate = `${year}-${month.toString().padStart(2, "0")}-01`;
    const endDate = `${year}-${month.toString().padStart(2, "0")}-${daysInMonth}`;

    let currentRow = headerRow + 1;

    for (let i = 0; i < employees.length; i++) {
        const employee = employees[i];

        // Get attendance records for this employee
        const attendanceSnapshot = await db.collection("attendance")
            .where("employeeId", "==", employee.id)
            .where("date", ">=", startDate)
            .where("date", "<=", endDate)
            .get();

        const attendanceMap = new Map();
        attendanceSnapshot.docs.forEach(doc => {
            const data = doc.data();
            const day = parseInt(data.date.split("-")[2]);
            attendanceMap.set(day, data);
        });

        // Employee row
        const row = worksheet.getRow(currentRow);
        row.values = [
            i + 1,
            employee.biometricCode,
            employee.name,
            employee.weeklyOff,
        ];

        // Attendance data for each day
        let presentCount = 0;
        let woCount = 0;
        let hdCount = 0;

        for (let day = 1; day <= daysInMonth; day++) {
            const attendance = attendanceMap.get(day);
            const cell = row.getCell(4 + day);

            if (attendance) {
                switch (attendance.status) {
                    case "present":
                        cell.value = "P";
                        presentCount++;
                        break;
                    case "absent":
                        cell.value = "A";
                        cell.font = { color: { argb: "FFFF0000" } };
                        break;
                    case "weekly_off":
                        cell.value = "W/O";
                        cell.fill = {
                            type: "pattern",
                            pattern: "solid",
                            fgColor: { argb: "FF90EE90" },
                        };
                        woCount++;
                        break;
                    case "half_day":
                        cell.value = "HD";
                        cell.fill = {
                            type: "pattern",
                            pattern: "solid",
                            fgColor: { argb: "FFFFFF00" },
                        };
                        hdCount++;
                        presentCount += 0.5;
                        break;
                    case "leave":
                        cell.value = "L";
                        break;
                }
            } else {
                // Check if it's the employee's weekly off
                const date = new Date(year, month - 1, day);
                const dayName = format(date, "EEEE");
                if (dayName === employee.weeklyOff) {
                    cell.value = "W/O";
                    cell.fill = {
                        type: "pattern",
                        pattern: "solid",
                        fgColor: { argb: "FF90EE90" },
                    };
                    woCount++;
                }
            }
        }

        // Totals
        row.getCell(4 + daysInMonth + 1).value = presentCount;
        row.getCell(4 + daysInMonth + 2).value = woCount;
        row.getCell(4 + daysInMonth + 3).value = hdCount;
        row.getCell(4 + daysInMonth + 4).value = presentCount + woCount;

        currentRow++;
    }

    // Summary rows
    currentRow += 2;
    worksheet.getCell(`A${currentRow}`).value = "STATISTICS";
    worksheet.getCell(`A${currentRow}`).font = { bold: true };

    currentRow++;
    worksheet.getCell(`A${currentRow}`).value = `Category: ${category}`;
    worksheet.getCell(`A${currentRow + 1}`).value = `Total Employees: ${employees.length}`;

    // Auto-fit columns
    worksheet.columns.forEach(column => {
        column.width = 12;
    });

    return worksheet;
}
