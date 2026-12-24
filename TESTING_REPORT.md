# Testing Report

Date: 2026-12-24

## Automated

| Check | Result |
|---|---|
| `npm test` (`scripts/test-helpers.js`) | Passed. Covers listing `id`/`_id`, media URLs, category aliases. |
| Android Metro bundle | HTTP 200, ~5.5 MB, includes new helpers |
| iOS Metro bundle | HTTP 200, ~5.5 MB |
| `npx expo export --platform ios` | Passed, 947 modules |
| `npx expo export --platform android` | Passed, 942 modules |
| `npx expo-doctor` | 19/20 passed. Remaining warning: native folders plus app.json config should stay in sync via prebuild. |
| IDE lint on edited source | No errors |
| Unit / component / E2E suites | None existed. No Jest or Detox suite was added beyond the helper script. |

## Live API

| Request | Result |
|---|---|
| `GET /api/health` | 200 |
| `GET /api/listings` | 200 `[]` |
| `GET /api/listings/filters` | 200 empty arrays |
| `POST /api/enquiries` with `{}` | 400 `Name and Instagram handle are required` |

Local MySQL has one live listing. The local API server was not running, so that listing was not exercised through HTTP.

## Native builds

| Build | Result |
|---|---|
| `npx expo prebuild` Android | Succeeded. Regenerated `android/`. |
| `npx expo prebuild` iOS | Succeeded. Created `ios/`. |
| `pod install` | Succeeded on retry. `ios/Pods` was later removed to recover disk space after the volume hit 100%. |
| `./gradlew assembleDebug` | Failed. First: stale Gradle 8.14.3. After prebuild: incomplete NDK 27 (`source.properties` missing), then disk full while reinstalling NDK 27. |
| `xcodebuild` | Not run. Disk was full before a simulator compile could start. |

## Manual device flows

Not re-run in this session. Expo Go SDK 58 was previously opened by the user. After these code changes, reload Expo Go to pick up the bundle. Production catalog is empty, so Home/Shop empty states are the expected live result.

## Not claimed

- Store release builds
- iOS simulator launch
- Android emulator launch
- Real photo upload against production
- Auth/logout/session tests (not part of the mobile app)
