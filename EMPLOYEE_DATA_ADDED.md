# Real Employee Data Added ✅

I've successfully integrated your real employee data into both the mobile and web applications!

## 📊 Data Summary

### Sites (3 total)
1. **Minerva 9th Floor** - 9 employees
2. **Minerva HO** - 8 employees  
3. **Royal Eksar** - 9 employees

**Total: 26 employees**

### Employees by Site

#### Minerva 9th Floor (9 employees)
- Omkar Gothankar (Key Supervisor)
- Firoj Md (Security)
- Pradeep (Security)
- Rahul (Security)
- Manish Yadav (Janitor)
- Kanhaiyalal Gupta (Janitor)
- Ganesh (Janitor)
- Divya (Housekeeping)
- Sandeep Takekar (Janitor)

#### Minerva HO (8 employees)
- Aalim (Housekeeping)
- Rehana (Housekeeping)
- Asma (Housekeeping)
- Shakila (Housekeeping)
- Amola Khatoon (Housekeeping)
- Aphasana (Housekeeping)
- Rehana Banu (Housekeeping)
- Ruksana (Housekeeping)

#### Royal Eksar (9 employees)
- Aalim (Housekeeping)
- Rehana (Housekeeping)
- Asma (Housekeeping)
- Shakila (Housekeeping)
- Amola Khatoon (Housekeeping)
- Aphasana (Housekeeping)
- Rehana Banu (Housekeeping)
- Pervin (Housekeeping)
- Ruksana (Housekeeping)

## 🔧 Changes Made

### Mobile App
- ✅ Created `mobile/lib/employeeData.ts` with all 26 employees
- ✅ Updated `mobile/lib/firestore.ts` to use real employee data
- ✅ Updated `mobile/types/index.ts` to include "Housekeeping" category
- ✅ Updated `AttendanceListScreen.tsx` to default to "Minerva 9th Floor"
- ✅ Each employee has a unique biometric code (e.g., MIN9-001, MINHO-002, ROYEK-003)

### Web App
- ✅ Created `web/lib/employeeData.ts` with all employees and sites
- ✅ Updated `web/types/index.ts` to include "Housekeeping" category
- ✅ Updated all site dropdowns:
  - Attendance Viewer
  - Reports Page
  - Billing Page
- ✅ All pages now default to "Minerva 9th Floor"

## 🎯 How to Use

### Mobile App
1. Open the app
2. You'll see employees from **Minerva 9th Floor** by default
3. Select any employee to mark their attendance
4. The photo and location will be captured automatically

### Web Admin
1. Go to **Attendance View** → Select site from dropdown
2. Go to **Reports** → Select site and month → Download Excel
3. Go to **Billing** → Select site → Generate invoice

## 📝 Notes
- All employees have "Sunday" as their weekly off (you can customize this later)
- Biometric codes follow the pattern: `[SITE_PREFIX]-[NUMBER]`
  - MIN9 = Minerva 9th Floor
  - MINHO = Minerva HO
  - ROYEK = Royal Eksar
- Employee IDs are sequential: E001 to E026

The app is now ready to use with your real employee data! 🎉
