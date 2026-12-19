# Scholara X — Android App (`@scholara-x/mobile`)

Capacitor Android wrapper for **https://scholara-x-g61v.vercel.app**.

## Build APK / Open in Android Studio
1. Install dependencies from the repo root:
   ```powershell
   pnpm install
   ```
2. Generate the native Android project and open it in Android Studio:
   ```powershell
   cd apps/mobile
   npx cap add android
   npx cap open android
   ```
3. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)** (or **Generate Signed Bundle / APK** for Google Play).
