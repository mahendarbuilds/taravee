# Taravee Issue Tracker

Status values: Open · In Progress · Fixed · Blocked · Deferred

## Status after implementation (2026-12-24)

| ID | Status |
|---|---|
| TAR-API-001 | Fixed on mobile (accepts `id` or `_id`). Backend still omits `_id` from restricted public queries. |
| TAR-FE-001 | Fixed |
| TAR-FE-002 | Fixed |
| TAR-FE-003 | Fixed |
| TAR-FE-004 | Fixed |
| TAR-FE-005 | Fixed |
| TAR-API-002 | Fixed |
| TAR-API-003 | Fixed |
| TAR-BUILD-001 | Blocked — production API is HTTP |
| TAR-BE-001 | Blocked — production catalog empty |
| TAR-BUILD-002 | Partial — native projects regenerated. Android APK and iOS simulator builds did not finish (disk full, incomplete NDK 27). |
| TAR-BE-002 | Blocked — sibling backend |
| TAR-FE-006 | Fixed |
| TAR-FE-007 | Fixed |
| TAR-FE-008 | Fixed |
| TAR-FE-009 | Fixed |
| TAR-FE-010 | Fixed |
| TAR-UI-001 | Fixed |
| TAR-FE-011 | Fixed |
| TAR-UI-002 | Partial — icon-only controls now have labels |
| TAR-BUILD-003 | Deferred — unused packages left in place |
| TAR-FE-012 | Fixed — `npm test` covers listing IDs and categories |
| TAR-FE-013 | Fixed |

## Priority order

1. Critical security / application-breaking
2. Critical functional
3. High integration
4. High performance
5. Medium
6. Low

---

## TAR-API-001 — Public listings may omit `_id`

- **Title:** Client listing identity depends on `_id`
- **Description:** Mobile navigation, keys, wishlist, and enquiry payloads use `listing._id`. Restricted public queries serialize `id` and can omit `_id`.
- **Module:** API integration
- **File:** `src/api.js`, listing screens; sibling `server/models/Listing.js`
- **Root cause:** Sequelize virtual `_id` is not in `PUBLIC_ATTRIBUTES`
- **Severity:** Critical
- **Solution:** Normalize `id`/`_id` in the mobile client. Backend should also expose a stable public id.
- **Complexity:** Low (mobile) / Low (backend)
- **Status:** Open

## TAR-FE-001 — Product detail infinite loader

- **Title:** Detail screen never leaves loading on fetch failure
- **Description:** `getListing` errors are swallowed. If there is no initial listing, `loading || !listing` stays true.
- **Module:** Product Detail
- **File:** `src/screens/ProductDetailScreen.js`
- **Root cause:** Empty `.catch()` and no error state
- **Severity:** Critical
- **Solution:** Track error, show retry, keep initial listing when present
- **Complexity:** Low
- **Status:** Open

## TAR-FE-002 — Home category names do not match listings

- **Title:** Category counts stay at zero
- **Description:** Home looks for `Designer Sarees`; stored category is `Designer Saree`.
- **Module:** Home
- **File:** `src/screens/HomeScreen.js`
- **Root cause:** Hardcoded plural labels vs web/backend singular values
- **Severity:** High
- **Solution:** Use the same category values as the web form / API, with display labels if needed
- **Complexity:** Low
- **Status:** Open

## TAR-FE-003 — Category tap does not filter Shop

- **Title:** Home categories open unfiltered Shop
- **Description:** Cards call `navigate('Shop')` with no params.
- **Module:** Home / Shop
- **File:** `src/screens/HomeScreen.js`, `src/screens/ShopScreen.js`
- **Root cause:** Incomplete navigation contract
- **Severity:** High
- **Solution:** Pass `category` and apply it on Shop
- **Complexity:** Low
- **Status:** Open

## TAR-FE-004 — Wishlist hides load failures

- **Title:** Saved tab shows empty state on API error
- **Description:** Catch sets `items` to `[]`, which renders the empty wishlist.
- **Module:** Wishlist
- **File:** `src/screens/WishlistScreen.js`
- **Root cause:** Error and empty are not distinguished
- **Severity:** High
- **Solution:** Error + retry UI
- **Complexity:** Low
- **Status:** Open

## TAR-FE-005 — Photo library permission not requested

- **Title:** Seller picker can fail without permission
- **Description:** `launchImageLibraryAsync` is called with no permission request.
- **Module:** Submission
- **File:** `src/screens/SubmissionFormScreen.js`
- **Root cause:** Missing `requestMediaLibraryPermissionsAsync`
- **Severity:** High
- **Solution:** Request permission and show a clear error if denied
- **Complexity:** Low
- **Status:** Open

## TAR-API-002 — Multipart Content-Type header

- **Title:** Manual multipart header can break uploads
- **Description:** Axios is given `Content-Type: multipart/form-data` without a boundary.
- **Module:** API
- **File:** `src/api.js`
- **Root cause:** Unnecessary header override
- **Severity:** High
- **Solution:** Let the runtime set the multipart header
- **Complexity:** Low
- **Status:** Open

## TAR-API-003 — Server error messages discarded

- **Title:** Forms show generic failure text
- **Description:** Enquiry and submission catches ignore `error.response.data.message`.
- **Module:** Forms
- **File:** `src/screens/PriceRequestScreen.js`, `src/screens/SubmissionFormScreen.js`
- **Root cause:** Empty catch bindings
- **Severity:** High
- **Solution:** Surface API/network messages without leaking internals
- **Complexity:** Low
- **Status:** Open

## TAR-BUILD-001 — Cleartext production API

- **Title:** App depends on HTTP IP endpoint
- **Description:** Store iOS builds enforce ATS; traffic is unencrypted.
- **Module:** Config
- **File:** `src/config.js`
- **Root cause:** Deployed API has no HTTPS hostname
- **Severity:** High
- **Solution:** Serve API over HTTPS. Mobile can switch URL via env.
- **Complexity:** Medium (infra)
- **Status:** Blocked — needs HTTPS on the API host

## TAR-BE-001 — Production catalog empty

- **Title:** Live `/listings` returns no pieces
- **Description:** Health is OK, catalog is empty, so production browse cannot be demonstrated.
- **Module:** Backend data
- **File:** live API / MySQL
- **Root cause:** No live listings published on the deployed server
- **Severity:** High
- **Solution:** Publish approved listings on production. Not a mobile code fix.
- **Complexity:** Low (ops)
- **Status:** Blocked — production data

## TAR-BUILD-002 — Native projects out of date

- **Title:** Android folder predates SDK 58; iOS folder missing
- **Description:** Expo Go works. Native `run:android` / `run:ios` need prebuild.
- **Module:** Build
- **File:** `android/`, missing `ios/`
- **Root cause:** SDK upgrade without regenerating native projects
- **Severity:** High
- **Solution:** `npx expo prebuild` before native/store builds
- **Complexity:** Medium
- **Status:** Open

## TAR-BE-002 — Default secrets and permissive CORS

- **Title:** Backend fallback secrets and open CORS
- **Description:** JWT/admin defaults and `cors({ origin: true })`.
- **Module:** Backend
- **File:** sibling `server/`
- **Root cause:** Development defaults
- **Severity:** High
- **Solution:** Require env secrets in production; restrict CORS
- **Complexity:** Low
- **Status:** Blocked — backend repo / deployment, not this workspace

## TAR-FE-006 — Shop filter errors ignored

- **Severity:** Medium
- **File:** `src/screens/ShopScreen.js`
- **Solution:** Keep listings usable; show a non-blocking filter warning or retry
- **Status:** Open

## TAR-FE-007 — Shop page window not reset

- **Severity:** Medium
- **File:** `src/screens/ShopScreen.js`
- **Solution:** Reset `visible` when search/category/condition change
- **Status:** Open

## TAR-FE-008 — Enquiry without listing

- **Severity:** Medium
- **File:** `src/screens/PriceRequestScreen.js`
- **Solution:** Block submit if listing is missing
- **Status:** Open

## TAR-FE-009 — Weak price validation

- **Severity:** Medium
- **File:** `src/screens/SubmissionFormScreen.js`
- **Solution:** Require positive numeric prices
- **Status:** Open

## TAR-FE-010 — Font load failure blank screen

- **Severity:** Medium
- **File:** `App.js`
- **Solution:** Handle `useFonts` error and continue with system fonts or retry
- **Status:** Open

## TAR-UI-001 — Detail controls ignore safe area

- **Severity:** Medium
- **File:** `src/screens/ProductDetailScreen.js`
- **Solution:** Offset back/heart with insets
- **Status:** Open

## TAR-FE-011 — Unhandled external links

- **Severity:** Medium
- **File:** multiple
- **Solution:** Shared `openUrl` helper with error alert
- **Status:** Open

## TAR-UI-002 — Accessibility labels incomplete

- **Severity:** Low
- **File:** multiple
- **Solution:** Add labels on icon-only controls
- **Status:** Open

## TAR-BUILD-003 — Unused dependencies

- **Severity:** Low
- **File:** `package.json`
- **Solution:** Remove unused packages after verifying no runtime import
- **Status:** Open

## TAR-FE-012 — No automated tests

- **Severity:** Medium
- **File:** repo
- **Solution:** Add focused unit tests for API helpers; keep device tests manual
- **Status:** Open

## TAR-FE-013 — Stale README

- **Severity:** Low
- **File:** `README.md`
- **Solution:** Update run/API/theme notes
- **Status:** Open
