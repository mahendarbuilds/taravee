# Deployment Guide

## Development

```bash
npm install
npm test
npx expo start
```

Open Expo Go for SDK 58. Phone and Mac must share Wi-Fi.

Override the API:

```bash
EXPO_PUBLIC_API_URL=http://<host>:5000/api npx expo start
```

- iOS simulator: `http://localhost:5000/api`
- Android emulator: `http://10.0.2.2:5000/api`

## Before a store build

1. Put the API behind HTTPS and set `EXPO_PUBLIC_API_URL` to that origin.
2. Publish live listings. The current production catalog is empty.
3. Free several gigabytes of disk. Android needs NDK `27.1.12297006` with a valid `source.properties`. NDK 28 is installed; 27 is incomplete.
4. Regenerate native projects if `app.json` plugins change:

```bash
npx expo prebuild
cd ios && pod install
```

5. Android debug APK:

```bash
cd android && bash ./gradlew assembleDebug
```

6. iOS:

```bash
npx expo run:ios
```

Use `ios/TaraveeStudio.xcworkspace`, not the `.xcodeproj`.

## Signing and stores

- Android package: `studio.taravee.app`
- iOS bundle: `studio.taravee.app`
- No EAS project, keystore, or App Store credentials are configured.
- Do not ship the debug keystore.

## Production blockers

- HTTP API
- Empty production catalog
- Backend secret and CORS hardening in the sibling server
- Disk space and NDK 27 on this machine
