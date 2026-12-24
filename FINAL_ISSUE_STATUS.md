# Final Issue Status

## Fixed in this mobile repo

- TAR-API-001 Listing identity works with `id` or `_id`
- TAR-FE-001 Product detail shows an error and retry instead of an endless loader
- TAR-FE-002 Home category counts match API category names
- TAR-FE-003 Home category cards open a filtered Shop
- TAR-FE-004 Saved tab distinguishes load failure from an empty wishlist
- TAR-FE-005 Seller photo picker requests library permission
- TAR-API-002 Multipart uploads no longer override `Content-Type`
- TAR-API-003 Forms show the server or network message
- TAR-FE-006 Shop filter failures can be retried
- TAR-FE-007 Shop paging resets when search or filters change
- TAR-FE-008 Price request is blocked when no listing is present
- TAR-FE-009 Prices must be positive numbers
- TAR-FE-010 Font load failure no longer leaves a blank screen
- TAR-UI-001 Detail back/heart and action bar respect safe area
- TAR-FE-011 External links fail with an alert
- TAR-FE-012 Helper tests added
- TAR-FE-013 README updated
- TAR-BUILD-002 Native Android and iOS projects regenerated for SDK 58

## Partial

- TAR-UI-002 Icon buttons used for wishlist, share, back, and photos now have accessibility labels. Full screen audit remains.

## Blocked

- TAR-BUILD-001 Production API is plain HTTP. Standalone iOS ATS currently sets `NSAllowsArbitraryLoads` to false, so a release iOS build cannot call `http://13.207.107.167:5000`.
- TAR-BE-001 Deployed catalog is empty.
- TAR-BE-002 Backend default secrets, open CORS, and `sync({ alter: true })` live in the sibling server repo.
- Native APK / simulator compile blocked by disk space and an incomplete Android NDK 27.

## Deferred

- TAR-BUILD-003 Unused packages (nativewind, reanimated, masked-view, worklets-core, Playfair) were not removed so the dependency change stays limited.
