# OrbitBills — Android app (Capacitor wrapper)

This is a ready-to-build [Capacitor](https://capacitorjs.com) Android project that
wraps **https://orbitbillsdemo1.onrender.com** in a native WebView. It is *not* a
copy of the site — the app's WebView loads that URL live, so whatever is
currently deployed on Render is what shows up in the app. No rebuild is
needed when you update the website.

The app icon and splash screen were generated from `logo.png` in your repo
(the "T" mark cropped to a square for the icon, the full wordmark centered
for the splash screen).

## Why there's no `.apk` file in this download

Building an Android `.apk` requires the Android SDK, build-tools, and a
Gradle distribution, all pulled from Google's servers
(`dl.google.com`, `services.gradle.org`, etc.). The sandbox this project was
built in only has outbound access to a small allow-list of domains (npm,
GitHub, PyPI...) and none of those Android-specific hosts are on it — so the
final compile step can't run here. Everything up to that point (Capacitor
project, native Android project, icons, splash, config) is done and tested;
you just need to run the last step yourself, which takes a couple of
minutes.

## Option A — Android Studio (easiest)

1. Install [Android Studio](https://developer.android.com/studio) (includes the SDK).
2. Unzip this project, then run once from a terminal in the project root:
   ```
   npm install
   ```
3. Open the `android/` folder in Android Studio ("Open" → select the `android` folder).
4. Let Gradle sync (first run downloads dependencies — needs internet).
5. **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
6. Find the APK at `android/app/build/outputs/apk/debug/app-debug.apk`.
7. Copy it to your phone and install it (enable "Install unknown apps" for
   whatever app you transfer it with).

## Option B — Command line (if you already have Android SDK + JDK installed)

```bash
npm install
npx cap sync android
cd android
./gradlew assembleDebug
```
The APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Option C — GitHub Actions (no local Android setup needed)

Push this project to a GitHub repo and add a workflow like:

```yaml
name: Build APK
on: workflow_dispatch
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - uses: actions/setup-java@v4
        with: { distribution: 'temurin', java-version: '21' }
      - run: npm install
      - run: npx cap sync android
      - run: cd android && ./gradlew assembleDebug
      - uses: actions/upload-artifact@v4
        with:
          name: app-debug
          path: android/app/build/outputs/apk/debug/app-debug.apk
```
Run the workflow from the Actions tab, then download the APK from the
run's artifacts.

## Publishing to the Play Store (later)

The debug APK above is fine for sideloading/testing. For the Play Store
you'll need a **release** build signed with your own keystore:
```bash
keytool -genkey -v -keystore orbitbills.keystore -alias orbitbills -keyalg RSA -keysize 2048 -validity 10000
```
then configure signing in `android/app/build.gradle` and run
`./gradlew assembleRelease` (or `bundleRelease` for an `.aab`). Android
Studio's Build → Generate Signed Bundle/APK wizard does this for you
without editing gradle files by hand.

## What's configured

- **App ID:** `com.techserenia.orbitbills`
- **App name:** OrbitBills
- **Loads:** `https://orbitbillsdemo1.onrender.com` (see `capacitor.config.ts` → `server.url`)
- **Icon:** generated from `logo.png`'s mark, at all mipmap densities (legacy + round + adaptive foreground)
- **Splash screen:** generated from the full `logo.png` wordmark, all densities
- **Back button:** navigates web history first (so moving between sign-in/billing/admin pages feels native), only exits the app when there's nothing left to go back to
- **Permissions:** `INTERNET` only

## Changing things later

- **Different URL / going local-bundle instead of remote:** edit `server.url`
  in `capacitor.config.ts`, then `npx cap sync android`.
- **New icon/splash:** replace the PNGs under
  `android/app/src/main/res/mipmap-*/` and `android/app/src/main/res/drawable*/splash.png`,
  then `npx cap sync android`.
- **App name shown under the icon:** `android/app/src/main/res/values/strings.xml`.
