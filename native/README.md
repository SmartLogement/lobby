# SmartLogement iPhone app (App Store version)

A small native shell (Capacitor 8) that opens https://smartlogement.ca and adds what Apple expects
from an App Store app: Apple push alerts, camera and photo access, and an offline page.

- Bundle ID: ca.smartlogement.app. iPhone only, portrait, iOS 15 and up.
- The site is the app. Changes pushed to smartlogement.ca show up in the iPhone app too, with no new App Store build.
- Inside the app, people join with the building code, or move an existing account in with a phone code.
  Google and email sign-in links are hidden there, because they would open outside the app.
- Alerts: the app saves its Apple device token through save_push. The notify function sends Apple push once these
  Supabase function secrets are set: APNS_KEY_P8 (the .p8 key text), APNS_KEY_ID, APNS_TEAM_ID.
  Set APNS_SANDBOX=1 only while testing a build installed straight from Xcode.

## Build

Building needs a Mac with Xcode, or a cloud Mac. `codemagic.yaml` at the top of this repository builds
`native/ios` in Codemagic and sends it to TestFlight.

On a Mac: `cd native && npm ci && npx cap sync ios && open ios/App/App.xcodeproj`, pick your team under
Signing & Capabilities, then Product > Archive.
