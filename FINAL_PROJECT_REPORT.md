# Final Project Report — Taravee Mobile

## What the app is

Taravee Studio is a pre-loved designer fashion client. Buyers browse pieces, save them locally, and request a price. Sellers submit a piece with photos. There is no mobile login. Admin stays on the web.

Stack: Expo SDK 58, React Native 0.88, React Navigation, Axios, AsyncStorage, MySQL API at `http://13.207.107.167:5000/api`.

## Workflow

Splash → Home / Shop / Sell / Saved / About → Product Detail → Price Request, and Sell → Submission Form.

## Issues found

See `TARAVEE_ISSUE_TRACKER.md`. The highest functional bug was listing identity: public Sequelize queries expose `id` and can omit `_id`, while the app used `_id`. Category labels on Home also did not match stored category values.

## What was fixed

The mobile client now accepts either id, shows real errors, filters Shop from Home categories, requests photo permission, and sends multipart uploads correctly. Design tokens were not replaced.

## What remains

- Production catalog is empty, so live browse cannot show pieces
- API is HTTP. A standalone iOS build will block it under current ATS settings
- Backend secrets and CORS are in the sibling `Taravee/server` repo and were not changed
- Android APK and iOS simulator binaries were not produced here because the disk filled and NDK 27 is incomplete

## Testing

`npm test` passed. Android and iOS JavaScript exports passed. Native compiles did not.

## Production readiness

The JavaScript app is ready to reload in Expo Go. It is not ready for App Store or Play Store release until HTTPS, catalog data, signing, and a successful native build are in place.

## Documents

- `PROJECT_OVERVIEW.md`
- `APPLICATION_WORKFLOW.md`
- `FRONTEND_AUDIT.md`
- `BACKEND_API_AUDIT.md`
- `TARAVEE_ISSUE_TRACKER.md`
- `TESTING_REPORT.md`
- `FINAL_TESTING_REPORT.md`
- `FINAL_ISSUE_STATUS.md`
- `DEPLOYMENT_GUIDE.md`
- `DEVELOPMENT_CHANGELOG.md`
- `TARAVEE_DEVELOPMENT_PROGRESS.md`
