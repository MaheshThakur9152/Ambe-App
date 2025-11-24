# Ambe Service Facility - Attendance & Billing Management System

A comprehensive attendance management, Excel report generation, and billing automation system with multi-role access control.

## 🏗️ Project Structure

```
Ambe-App/
├── web/                    # Next.js Admin Portal
├── mobile/                 # React Native Supervisor App
└── functions/              # Firebase Cloud Functions
```

## 🚀 Features

### Web Admin Portal (Next.js)
- ✅ Role-based authentication (Admin/Boss)
- ✅ Employee management (CRUD operations)
- ✅ Invoice generation with auto-calculations
- ✅ PDF invoice generation
- ✅ Payment tracking
- ✅ Analytics dashboard
- ✅ Billing management

### Mobile App (React Native/Expo)
- ✅ Supervisor login
- ✅ Camera-based attendance marking
- ✅ GPS location capture
- ✅ Photo upload to Firebase Storage
- ✅ Offline support (coming soon)
- ✅ Real-time sync with Firestore

### Backend (Firebase Cloud Functions)
- ✅ Automated monthly Excel generation
- ✅ Scheduled reports (1st of every month)
- ✅ Manual report generation API
- ✅ Excel formatting matching exact specifications

## 📋 Prerequisites

- Node.js 18+ installed
- Firebase account
- Expo CLI (for mobile development)
- Git

## 🔧 Setup Instructions

### 1. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project named "Ambe-Service"
3. Enable the following services:
   - **Authentication** → Email/Password
   - **Firestore Database** → Start in production mode
   - **Storage** → Default bucket
   - **Functions** → Enable billing (Blaze plan required)

4. Get your Firebase config:
   - Go to Project Settings → General
   - Scroll to "Your apps" → Add web app
   - Copy the config object

### 2. Web Admin Portal Setup

```bash
cd web

# Install dependencies (already done)
npm install

# Create .env.local file
cp .env.example .env.local

# Add your Firebase config to .env.local:
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Run development server
npm run dev
```

**Demo Login Credentials:**
- Admin: `admin@ambe.com` / `admin123`
- Boss: `boss@ambe.com` / `boss123`

### 3. Mobile App Setup

```bash
cd mobile

# Install dependencies (already done)
npm install

# Create .env file
touch .env

# Add Firebase config to .env:
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id

# Start Expo development server
npx expo start
```

### 4. Firebase Functions Setup

```bash
cd functions

# Install dependencies
npm install

# Login to Firebase
firebase login

# Initialize Firebase project
firebase use --add
# Select your project from the list

# Deploy functions
npm run deploy
```

## 📊 Database Schema

### Collections

#### `users`
- userId (string)
- name (string)
- email (string)
- role (enum: supervisor | admin | boss)
- assignedSites (array)
- isActive (boolean)

#### `employees`
- employeeId (string)
- biometricCode (string, unique)
- name (string)
- siteId (string)
- category (enum: Janitor | Key Supervisor | Security | Other)
- weeklyOff (string)
- ratePerDay (number)
- joiningDate (string)
- isActive (boolean)

#### `attendance`
- attendanceId (string)
- employeeId (string)
- siteId (string)
- date (string, YYYY-MM-DD)
- status (enum: present | absent | weekly_off | half_day | leave)
- photoUrl (string)
- location (object: {latitude, longitude})
- supervisorId (string)
- remarks (string)
- syncStatus (enum: synced | pending)

#### `invoices`
- invoiceId (string)
- invoiceNo (string, unique)
- siteId (string)
- billingPeriod (object)
- services (array)
- calculations (object)
- paymentStatus (enum: paid | unpaid)
- pdfUrl (string)

#### `sites`
- siteId (string)
- siteName (string)
- address (string)
- clientName (string)
- clientGSTIN (string)
- supervisorId (string)
- isActive (boolean)

## 🔐 Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isAuthenticated() && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    function isBoss() {
      return isAuthenticated() && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'boss';
    }
    
    function isSupervisor() {
      return isAuthenticated() && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'supervisor';
    }
    
    // Employees collection
    match /employees/{employeeId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if isAdmin();
    }
    
    // Attendance collection
    match /attendance/{attendanceId} {
      allow read: if isAuthenticated();
      allow create: if isSupervisor();
      allow update, delete: if isAdmin() || isBoss();
    }
    
    // Invoices collection
    match /invoices/{invoiceId} {
      allow read: if isAdmin() || isBoss();
      allow create, update, delete: if isAdmin();
    }
    
    // Sites collection
    match /sites/{siteId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if isAdmin();
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuthenticated() && 
                  (request.auth.uid == userId || isAdmin() || isBoss());
      allow create, update, delete: if isAdmin();
    }
  }
}
```

## 📱 Usage

### For Supervisors (Mobile App)

1. Login with supervisor credentials
2. View list of employees at assigned site
3. Tap on an employee to mark attendance
4. Capture photo using camera
5. Select attendance status (P/A/HD/W/O/Leave)
6. Add optional remarks
7. Save - data syncs to Firestore

### For Admins (Web Portal)

1. Login at `http://localhost:3000/login`
2. **Employee Management:**
   - Add new employees
   - Search and edit existing employees
   - Assign to sites
3. **Billing:**
   - Generate invoices
   - Download PDFs
   - Mark payment status
4. **Dashboard:**
   - View analytics
   - Monitor unpaid bills

### For Boss (Web Portal)

1. Login with boss credentials
2. View dashboard with:
   - Total unpaid amount
   - Active sites count
   - Worker statistics
   - Revenue trends
3. Download bills in bulk
4. View site-wise summaries

## 🔄 Automated Processes

### Monthly Excel Generation
- **Trigger:** 1st of every month at 00:00 IST
- **Action:** Generates Excel reports for all active sites
- **Format:** Matches exact specification with:
  - Site-wise attendance sheets
  - Day-by-day tracking
  - Summary calculations
  - Color-coded cells
  - Statistics box

## 🛠️ Development

### Web App
```bash
cd web
npm run dev      # Development server
npm run build    # Production build
npm run lint     # Run ESLint
```

### Mobile App
```bash
cd mobile
npx expo start   # Start Expo dev server
npx expo start --android  # Run on Android
npx expo start --ios      # Run on iOS
```

### Functions
```bash
cd functions
npm run build    # Compile TypeScript
npm run serve    # Local emulator
npm run deploy   # Deploy to Firebase
```

## 📦 Tech Stack

### Web
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Backend:** Firebase (Auth, Firestore, Storage)
- **PDF:** jsPDF
- **Charts:** (To be added)

### Mobile
- **Framework:** React Native (Expo)
- **Language:** TypeScript
- **Navigation:** React Navigation
- **Camera:** expo-camera / expo-image-picker
- **Location:** expo-location
- **Backend:** Firebase

### Backend
- **Runtime:** Node.js 18
- **Functions:** Firebase Cloud Functions
- **Excel:** ExcelJS
- **Scheduling:** Cloud Scheduler

## 🚧 Roadmap

- [ ] Offline sync for mobile app
- [ ] Push notifications
- [ ] WhatsApp integration for bill sharing
- [ ] Face recognition attendance
- [ ] Advanced analytics
- [ ] Payroll integration
- [ ] Multi-language support

## 📝 License

Proprietary - Ambe Service Facility Pvt. Ltd.

## 👥 Support

For issues or questions, contact: contact@ambeservice.com
