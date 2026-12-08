# ITIHASA QUEST — Android & Google Play Store Deployment Guide

This repository (`com.itihasaquest.app`, **ITIHASA QUEST**) includes the Capacitor web configuration ([capacitor.config.ts](capacitor.config.ts)), Progressive Web App / Offline Service Worker ([public/manifest.json](public/manifest.json), [public/sw.js](public/sw.js)), adaptive mobile launcher icons & splash screen (`public/assets/icon_192.png`, `public/assets/icon_512.png`, `public/assets/splash_screen.png`), safe-area CSS (`env(safe-area-inset-*)` in [src/index.css](src/index.css)), and the Android lifecycle / hardware Back Button bridge ([src/services/androidBridgeService.ts](src/services/androidBridgeService.ts)).

> **Important Environment Note:** This Windows development workstation currently has `java`/`javac` and `npx` installed, but **does not have Android SDK (`ANDROID_HOME` / `ANDROID_SDK_ROOT`), Gradle, `adb`, or `@capacitor/android` installed**. Therefore `.apk` / `.aab` binary compilation cannot be run locally on this machine until Android Studio / Android SDK and Capacitor CLI packages are installed. Follow the exact commands below on a build machine with Android Studio.

---

## 1. Prerequisites on Build Machine

1. **Node.js 18+ & npm**
2. **Java JDK 17** (`JAVA_HOME` configured)
3. **Android Studio (Ladybug or newer)** with:
   - Android SDK Platform (API 34 or API 35 — required by Google Play `targetSdkVersion >= 34`)
   - Android SDK Build-Tools
   - Android SDK Command-line Tools (`ANDROID_HOME` set, `%ANDROID_HOME%\platform-tools` in `PATH`)

---

## 2. Build Web Bundle & Initialize Capacitor Android Project

Run from the project root (`ITIHASA-QUEST`):

```bash
# 1. Install dependencies & build production web assets into dist/
npm install
npm run build

# 2. Install Capacitor core, CLI, and Android platform packages
npm install @capacitor/core @capacitor/app
npm install -D @capacitor/cli
npm install @capacitor/android

# 3. Generate native android/ project using capacitor.config.ts (appId: com.itihasaquest.app)
npx cap add android

# 4. Copy built dist/ assets & plugins into the native Android project
npx cap sync android
```

---

## 3. Configure Adaptive Launcher Icons, Splash Screen & Permissions

1. Copy/generate Android `mipmap-*` adaptive launcher icons from `public/assets/icon_512.png` and `public/assets/splash_screen.png` (or run `npx @capacitor/assets generate --android` after placing `assets/icon-only.png` & `assets/splash.png`).
2. Verify `android/app/src/main/AndroidManifest.xml` includes:
   - `android.permission.INTERNET` (required for Multiplayer rooms, Leaderboard sync, and optional Google Sign-In)
   - `android.permission.ACCESS_NETWORK_STATE`
   - Portrait-locked or responsive `android:screenOrientation="portrait"` and `android:windowSoftInputMode="adjustResize"`
3. Ensure `android/variables.gradle` targets `compileSdkVersion = 34` (or `35`), `targetSdkVersion = 34` (or `35`), and `minSdkVersion = 23`.
4. Set `versionCode` (incrementing integer, starting at `1`) and `versionName "1.0.0"` inside `android/app/build.gradle`.

---

## 4. Production Backend & Multiplayer URL Configuration

During local development, Vite serves `/api/*` via `server/multiplayerPlugin.ts`.  
For production hosting outside Vite, run the standalone Node server:

```bash
npm run build
node server/standaloneServer.mjs
```

Deploy [server/standaloneServer.mjs](server/standaloneServer.mjs) + `server/apiRouter.mjs` + `public/data/questions/` behind HTTPS (e.g., Render, Railway, Fly.io, or Cloud Run) so Android Multiplayer & Leaderboards reach `/api/multiplayer/*`, `/api/rewards/claim`, and `/api/leaderboard` over TLS (`https://`).

---

## 5. Generate Upload Keystore & Signed Release `.aab`

Never lose or commit your `.jks` keystore file or passwords!

```bash
# Generate release upload keystore
keytool -genkeypair -v ^
  -keystore itihasa-upload-key.jks ^
  -alias itihasa-key ^
  -keyalg RSA -keysize 2048 -validity 10000

# Build signed Android App Bundle (.aab) via Gradle
cd android
./gradlew bundleRelease
```

The signed AAB is written to:
`android/app/build/outputs/bundle/release/app-release.aab`

For local USB device testing (`.apk`):
```bash
./gradlew assembleRelease
adb install app/build/outputs/apk/release/app-release.apk
```

---

## 6. Google Play Console Store Listing & Compliance Checklist

| Play Console Section | Recommended Value / Answer |
| :--- | :--- |
| **App Name** | ITIHASA QUEST |
| **Package Name** | `com.itihasaquest.app` |
| **Category** | Educational / Trivia / Adventure Game |
| **Graphics Required** | 512x512 High-res Icon (`public/assets/icon_512.png`), 1024x500 Feature Graphic, 2+ Phone Screenshots (`1080x1920`), optional 7"/10" Tablet screenshots |
| **Data Safety** | Declares optional **Personal Info** (Player Display Name / optional Google Sign-In Email & Avatar), **App Activity** (quiz scores, rank, leaderboard entries stored in `server/data/game_db.json`). Encrypted in transit via HTTPS; no third-party ad SDKs. |
| **Content Rating (IARC)** | **Everyone (PEGI 3 / ESRB E)** — educational history, mythology, culture & general knowledge; no violence, gambling, or real-money purchases. |
| **Target Audience** | 13+ or General Audience (declare Families compliance carefully if selecting Under 13). |
| **Privacy Policy** | Host a public HTTPS Privacy Policy URL explaining localStorage progress storage, optional Google Sign-In, and multiplayer leaderboard name display. |

---

## 7. Pre-Submission Testing Checklist

- [ ] Test cold start & splash screen on physical Android device or Emulator (API 29–35).
- [ ] Verify touch targets (`>= 44px`), portrait responsiveness (`390x844` / `360x800`), and safe-area top/bottom padding.
- [ ] Verify audio unlocks on first tap, category music pauses on app minimize (`visibilitychange`), and resumes cleanly on foreground return.
- [ ] Verify Android hardware Back Button routes cleanly (`Quiz -> Level Map -> Category Intro -> 11 Themes -> Main Menu`).
- [ ] Verify Offline Beginner Journey works with airplane mode enabled after first load (`public/sw.js`).
- [ ] Verify Multiplayer room create/join/rejoin and duplicate reward claim protection (`409` from `/api/rewards/claim`).
