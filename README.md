# CareAi - Your Personal Health Companion App

A smart, friendly AI-powered health companion that analyzes symptoms, identifies root causes, and provides personalized wellness guidance in seconds.

## What is CareAi?

**CareAi** is a first-level health advisor that helps you understand your symptoms without fear, judgment, or jargon. It's not a doctor—it's a caring companion that supports informed self-care.

### Key Features

🩺 **Smart Symptom Analysis**
- Analyzes symptoms based on your age, sex, weight, and health profile
- Identifies root cause categories (stress, sleep, nutrition, hydration, etc.)
- Classifies severity: Mild, Moderate, or Severe

🥗 **Personalized Suggestions**
- Natural food recommendations
- Lifestyle improvements
- Category-based smart advice

💡 **Motivational Support**
- Personalized quotes based on your condition
- Calm, supportive tone
- Non-judgmental guidance

🔒 **Privacy First**
- All data stored locally on your device
- No cloud upload or tracking
- Offline functionality

## How to Use

### Web Version (Instant Start)
1. Open `index.html` in your browser
2. Save your profile once
3. Describe your symptoms
4. Get instant analysis and guidance

### Android APK (Mobile App)
1. Follow [ANDROID_DEPLOYMENT.md](ANDROID_DEPLOYMENT.md) for build instructions
2. Install on Android 5.0+
3. Use offline, anytime, anywhere

## Installation

### Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (first load only)
- For Android: Android 5.0+ device

### Quick Start
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Serve locally
python -m http.server 8000
# Then visit http://localhost:8000
```

## Files

| File | Purpose |
|------|---------|
| `index.html` | Main app interface |
| `script.js` | Core analysis logic |
| `styles.css` | User interface styling |
| `APP_MANIFESTO.md` | App vision, values, and mission |
| `ANDROID_DEPLOYMENT.md` | Build & deploy as Android APK |
| `PRIVACY_POLICY.md` | Full privacy details |
| `AndroidManifest.xml` | Android app configuration |
| `strings.xml` | Android localization strings |

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: Browser localStorage (no backend)
- **Responsive**: Works on desktop, tablet, mobile
- **Deployment**: Web app, PWA, Android APK

## Important Disclaimer

⚠️ **CareAi is NOT a medical diagnosis tool.**

- Always consult a healthcare professional for serious symptoms
- This app provides general wellness guidance only
- Emergency symptoms? Seek immediate medical help
- Never ignore persistent health issues

Read full disclaimer in [PRIVACY_POLICY.md](PRIVACY_POLICY.md)

## Root Cause Categories

CareAi identifies symptoms across these categories:

✅ Stress / Mental Health  
✅ Sleep-related issues  
✅ Nutritional deficiency  
✅ Bone / Joint problems  
✅ Digestive issues  
✅ Hydration issues  
✅ Infection / illness  
✅ Lifestyle imbalance  

## Deploy as Android App

```bash
# 1. Install Cordova
npm install -g cordova

# 2. Create project
cordova create CareAi com.careai.health CareAi

# 3. Add Android
cordova platform add android

# 4. Build APK
cordova build android
```

See [ANDROID_DEPLOYMENT.md](ANDROID_DEPLOYMENT.md) for full guide.

## Host as MOD APK

To host on APK distribution sites:
1. Sign the APK (see deployment guide)
2. Create developer account on ModApk.co or similar
3. Upload APK + metadata (name, description, shots)
4. Include APP_MANIFESTO.md as description
5. Publish

## Contributing

CareAi is open-source. Contributions welcome!

- Report bugs in GitHub Issues
- Suggest features via discussions
- Submit PRs for improvements
- Help translate strings

## License

GNU General Public License v3.0 (GNU GPL v3)

### You are free to:
✅ Use the app commercially  
✅ Modify the code  
✅ Distribute copies  

### You must:
📋 Share modifications under same license  
📋 Include original copyright notice  
📋 Disclose source code  

## Support

- **Questions?** See APP_MANIFESTO.md
- **Privacy concerns?** Read PRIVACY_POLICY.md
- **Deploy help?** Check ANDROID_DEPLOYMENT.md
- **Bug reports?** Open an issue

## About the Project

**Created**: May 22, 2026  
**Version**: 1.0  
**Creator**: Kathiravan's AI Personal Health Assistant Project

---

**Your health is your greatest wealth. CareAi is here to help you protect it.** 💚
