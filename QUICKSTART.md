# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Test the Web App (No Setup Required)

The web app is already running with demo mode enabled!

1. Open your browser to: `http://localhost:3000`
2. Click "Admin Portal"
3. Login with demo credentials:
   - **Email:** `admin@ambe.com`
   - **Password:** `admin123`
4. Explore the dashboard, employees, and billing sections!

### Step 2: Set Up Firebase (For Production)

1. **Create Firebase Project:**
   ```bash
   # Go to https://console.firebase.google.com/
   # Click "Add project" → Name it "Ambe-Service"
   # Enable Google Analytics (optional)
   ```

2. **Enable Services:**
   - Authentication → Email/Password ✅
   - Firestore Database → Create database ✅
   - Storage → Get started ✅

3. **Get Config Keys:**
   - Project Settings → General → Your apps
   - Click "Web" icon → Register app
   - Copy the `firebaseConfig` object

4. **Add to Web App:**
   ```bash
   cd web
   # Create .env.local and paste:
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain_here
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket_here
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
   ```

5. **Deploy Security Rules:**
   ```bash
   # From project root
   firebase login
   firebase init
   # Select Firestore, Functions, Storage
   # Use existing files when prompted
   
   firebase deploy --only firestore:rules
   firebase deploy --only storage:rules
   ```

### Step 3: Create First Admin User

1. Go to Firebase Console → Authentication
2. Click "Add user"
3. Email: `your-email@company.com`
4. Password: Create a strong password
5. Go to Firestore → Create collection `users`
6. Add document with ID matching the user UID:
   ```json
   {
     "userId": "same-as-auth-uid",
     "name": "Your Name",
     "email": "your-email@company.com",
     "role": "admin",
     "assignedSites": [],
     "isActive": true
   }
   ```

### Step 4: Add Sample Data

**Add a Site:**
```javascript
// Firestore → sites collection
{
  "siteId": "auto-generated",
  "siteName": "HK Site - Kandivali",
  "address": "123 Main St, Mumbai",
  "clientName": "ABC Corporation",
  "clientGSTIN": "27XXXXX1234X1ZX",
  "supervisorId": "",
  "isActive": true
}
```

**Add an Employee:**
```javascript
// Firestore → employees collection
{
  "employeeId": "auto-generated",
  "biometricCode": "E001",
  "name": "Rajesh Kumar",
  "siteId": "site-id-from-above",
  "category": "Janitor",
  "weeklyOff": "Sunday",
  "ratePerDay": 500,
  "joiningDate": "2024-01-01",
  "isActive": true
}
```

### Step 5: Test Mobile App

```bash
cd mobile

# Install Expo Go app on your phone from:
# iOS: App Store
# Android: Play Store

# Start the dev server
npx expo start

# Scan the QR code with:
# iOS: Camera app
# Android: Expo Go app
```

## 📊 What You Can Do Now

### Web Portal (Admin)
✅ View dashboard with analytics  
✅ Add/edit/search employees  
✅ Generate invoices  
✅ Download PDF invoices  
✅ Mark payment status  
✅ View unpaid bills  

### Mobile App (Supervisor)
✅ Login as supervisor  
✅ View employee list  
✅ Mark attendance with photo  
✅ Capture GPS location  
✅ Add remarks  

### Automated Features
✅ Monthly Excel generation (Cloud Functions)  
✅ PDF invoice generation  
✅ Real-time data sync  

## 🎯 Next Steps

1. **Customize Branding:**
   - Update company logo
   - Change color scheme in `tailwind.config.js`
   - Update company details in invoice template

2. **Add More Features:**
   - Implement offline sync for mobile
   - Add push notifications
   - Create analytics charts
   - Add WhatsApp integration

3. **Deploy to Production:**
   - Web: Deploy to Vercel
   - Mobile: Build with EAS
   - Functions: Already on Firebase

## 🆘 Troubleshooting

**Web app won't start:**
```bash
cd web
rm -rf .next node_modules
npm install
npm run dev
```

**Mobile app errors:**
```bash
cd mobile
rm -rf node_modules
npm install
npx expo start --clear
```

**Firebase connection issues:**
- Check `.env.local` has correct keys
- Verify Firebase project is active
- Check browser console for errors

## 📞 Need Help?

- Check `README.md` for detailed documentation
- Review Firebase Console for data
- Check browser/terminal console for errors

---

**You're all set! 🎉**

The system is now ready for testing. Start by exploring the web portal at `http://localhost:3000`!
