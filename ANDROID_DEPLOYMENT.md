# CareAi - Android APK Deployment Guide

## Application Details

**App Name**: CareAi  
**Package Name**: com.careai.health  
**Version**: 1.0  
**Min SDK**: Android 5.0 (API 21)  
**Target SDK**: Android 14 (API 34)  
**License**: GNU GPL v3

---

## Option 1: Convert to Android APK (Web-Based Hybrid)

This app is built as a progressive web app (HTML/CSS/JS). To deploy as Android APK, use:

### Method A: Using Apache Cordova (Recommended)

#### Step 1: Install Node.js and Cordova
```bash
npm install -g cordova
```

#### Step 2: Create a Cordova Project
```bash
cordova create CareAi com.careai.health CareAi
cd CareAi
```

#### Step 3: Add Android Platform
```bash
cordova platform add android
```

#### Step 4: Copy Web Files
```bash
# Copy index.html, script.js, styles.css to www/ folder
cp index.html www/
cp script.js www/
cp styles.css www/
```

#### Step 5: Build APK
```bash
cordova build android
```

The APK will be at: `platforms/android/app/build/outputs/apk/debug/app-debug.apk`

---

### Method B: Using Flutter/React Native (Advanced)

Rewrite the app as a native Flutter or React Native app for better performance.

---

## Option 2: Web App Installation (Easier for Testing)

### Android Devices
1. Open `index.html` in a browser (Chrome, Firefox, etc.)
2. Tap menu → "Install app" or "Add to Home screen"
3. App will be installed as a web app shortcut

---

## Option 3: Android Studio (Native APK)

1. Create an Android Hybrid App in Android Studio
2. Use a WebView component to load the HTML file
3. Add the web files to `assets/www/`
4. Build and sign the APK

---

## Deployment & Hosting

### Host as MOD APK File

**Where to Host:**
- **ModApk.co** - MOD APK distribution site
- **APKCombo** - APK hosting and distribution
- **Andropalace** - APK sharing platform
- **Your Own Website** - Host on GitHub Pages or Firebase Hosting

### For GitHub Pages (Free Hosting):

```bash
# Push web version to GitHub
git init
git add .
git commit -m "CareAi v1.0"
git branch -M main
git remote add origin https://github.com/yourusername/careai.git
git push -u origin main
```

Then enable GitHub Pages in Settings → set source to `main` branch.

---

## Pre-Deployment Checklist

- ✅ App name: **CareAi**
- ✅ Version: **1.0**
- ✅ Package name: **com.careai.health**
- ✅ Permissions: Internet, Network State
- ✅ Min SDK: API 21 (Android 5.0+)
- ✅ Target SDK: API 34 (Android 14)
- ✅ Icon: Create `ic_launcher.png` (192x192 px)
- ✅ Signature: Sign APK with your keystore
- ✅ Privacy Policy: Include disclaimer in-app
- ✅ Manifesto: APP_MANIFESTO.md included

---

## Signing the APK

### Generate Release Key
```bash
keytool -genkey -v -keystore careai-release.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias CareAi
```

### Sign APK with Cordova
```bash
cordova build android --release -- --keystore=careai-release.keystore --storePassword=YourPassword --alias=CareAi --password=YourPassword
```

---

## Upload to MOD APK Sites

### For ModApk.co:
1. Create developer account
2. Upload signed APK
3. Add description, screenshots, manifesto
4. Set permissions: Internet
5. Publish

### Metadata Required:
- **App Name**: CareAi
- **Description**: Your Personal Health Companion - Get health guidance based on your symptoms
- **Short Description**: AI-powered health symptom analysis and wellness advice
- **Category**: Health & Fitness / Medical
- **Content Rating**: 3+ (PEGI)
- **Version**: 1.0
- **Requires Android**: 5.0+
- **File Size**: ~5-8 MB

---

## Support & Updates

- **Bug Reports**: Email support@careai.health
- **Feature Requests**: Open GitHub Issues
- **Security**: Report vulnerabilities privately
- **Privacy**: No data collection; all processing is local

---

## Legal Requirements

Before publishing:

1. **Privacy Policy**: Create and include in app
2. **Terms of Service**: Define user responsibilities
3. **Medical Disclaimer**: Clearly state this is NOT medical diagnosis
4. **License**: Choose GNU GPL v3 or MIT

Sample Privacy Policy template included in `PRIVACY_POLICY.md`

---

## Build Script (Automated)

Create `build-apk.sh` for automated builds:

```bash
#!/bin/bash

echo "Building CareAi APK..."
cordova clean
cordova build android --release

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "APK location: platforms/android/app/build/outputs/apk/release/"
else
    echo "❌ Build failed!"
    exit 1
fi
```

---

**Ready to deploy? Start with Option 1 (Cordova) for fastest results.**

For support, refer to `APP_MANIFESTO.md` and the in-app disclaimer.
