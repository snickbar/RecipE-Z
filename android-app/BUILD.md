# Building the RecipE-Z Android APK (for Claude Code on the owner's PC)

The app is a Capacitor shell that loads https://recipe-z-aaba1.web.app, so web changes only need
`firebase deploy --only hosting`. Rebuild the APK only when something in `android-app/` changes.

Do these from the `android-app` folder, one step at a time, explaining each in plain language:

1. `npm ci`
2. Deploy the web code first (from the repo root): `firebase deploy --only hosting`
3. Register the Android app in Firebase (skip if `firebase apps:list` already shows it):
   `firebase apps:create android "RecipE-Z Android" --package-name com.snickbar.recipez`
4. Add the SHA-1 and SHA-256 of this PC's debug keystore (`cd android && gradlew signingReport`):
   `firebase apps:android:sha:create <appId> <hash>`
5. Download the config AFTER adding the hashes:
   `firebase apps:sdkconfig android <appId> -o android/app/google-services.json`
   (ignored by git on purpose)
6. `npx cap sync android`, then in `android`: `gradlew assembleDebug`
7. The APK is `android/app/build/outputs/apk/debug/app-debug.apk`. Help the owner install it on the phone.

## Test on the phone
- Sign in with Google and check the recipes appear.
- Start a 2 minute timer, switch apps: it rings.
- Start a 2 minute timer, swipe the app away: it rings.
- Start, then pause or delete a timer: it must not ring.

Android's "Force stop" (in Settings) cancels all alarms; no app can prevent that.
