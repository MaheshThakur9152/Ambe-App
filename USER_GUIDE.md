# Ambe-App Upgrade: User Guide

This guide explains the new features and improvements made to the Ambe-App Mobile Application and Web Admin Panel.

## 📱 Mobile App (Supervisor)

### 1. Modern "Apple-style" UI
- The app now features a clean, minimalist design inspired by iOS.
- **Navigation**: Use the bottom tabs or clear header buttons.
- **Visuals**: Rounded corners, soft shadows, and clear typography.

### 2. Hindi Language Support (Default)
- The app now defaults to **Hindi**.
- **Change Language**:
  1. Go to the Dashboard.
  2. Tap **Settings** in the top right corner.
  3. Toggle between **English** and **Hindi**.

### 3. Enhanced Attendance Marking
- **Photo Capture**: Taking a photo is now **mandatory** for marking "Present".
- **Location**: The app automatically captures the GPS location.
- **Time**: The current time is recorded automatically.
- **Retake**: You can retake the photo if needed before saving.

## 💻 Web Admin Panel

### 1. Attendance Viewer
- Navigate to **Attendance View** from the sidebar.
- View daily attendance records with:
  - **Photos**: Click on a photo to view it in full size.
  - **Location**: Click "View Location" to open Google Maps.
  - **Status**: Color-coded badges (Present, Absent, etc.).

### 2. Excel Export (Exact Format)
- Navigate to **Billing > Reports** (or click "Monthly Reports" in Attendance View).
- Select the **Site** and **Month**.
- Click **Download Excel**.
- The file will match the exact format of `ATTENDANCE - AMBE (5).xlsx`.

### 3. Billing & Invoicing
- Navigate to **Billing > Generate Invoice**.
- Fill in the invoice details (Site, Month, Line Items).
- The system automatically calculates:
  - Subtotal
  - GST (18%)
  - Grand Total
  - Amount in Words
- Click **Save Invoice** to generate a PDF matching the company's format.

## 🛠️ Technical Verification

### Mobile App
- **Build**: Run `npx expo start` to launch the app.
- **Test**:
  - Verify Hindi text appears by default.
  - Try marking attendance without a photo (should show error).
  - Verify photo uploads (in Demo mode, it simulates success).

### Web App
- **Build**: Run `npm run dev` to start the local server.
- **Test**:
  - Go to `/dashboard/reports` and generate an Excel file. Open it to verify columns.
  - Go to `/dashboard/billing/new` and create a test invoice.

## ⚠️ Notes
- **Demo Mode**: The app is currently configured to run in "Demo Mode" if Firebase keys are missing. This allows you to test all UI/UX features without a backend connection.
- **Production**: To go live, update the `.env` files with your real Firebase credentials.
