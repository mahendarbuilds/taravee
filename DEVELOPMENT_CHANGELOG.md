# Development Changelog

## 2026-12-24 — Reliability pass

### Fixed

- Normalize listing IDs so Shop, detail, wishlist, and enquiries work when the API returns `id` instead of `_id`
- Product detail error/retry, safe-area controls, and live window width
- Home category aliases and navigation into a filtered Shop
- Wishlist error state
- Photo-library permission, numeric price checks, and upload MIME types
- Multipart requests no longer set a boundary-less Content-Type
- Form and link error messages
- Font-load failure and splash animation cleanup
- Shop filter retry and page reset
- README and helper tests

### Native

- Regenerated `android/` and created `ios/` for Expo SDK 58
- `pod install` completed once
- Android debug APK and iOS simulator builds did not finish (disk full, incomplete NDK)

### Not changed

- Visual identity (ivory, gold, Cinzel, Tangerine, Plus Jakarta Sans)
- Business rules for enquiry and submission
- Backend server code
