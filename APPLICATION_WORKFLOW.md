# Taravee Mobile — Application Workflow

There is no login or logout. The journey is launch → browse / save / enquire / sell.

## Launch

1. Native splash / blank ivory screen while fonts load (`App.js`).
2. In-app `SplashScreen` plays logo animation for 2.5s, then `replace('Main')`.
3. Tabs mount with shared `AppHeader` (logo + Instagram).

**Gaps:** font load failure leaves a blank screen; splash timer is the only exit.

## Home

- **Purpose:** Brand landing, featured hero, category browse, promise, Instagram.
- **API:** `GET /listings`
- **Actions:** Shop Collection, Sell Yours, View All, category cards, Instagram, pull-to-refresh.
- **Loading / error:** Loader and retry exist.
- **Empty:** Hero falls back to local `hero-bride.jpg`. Category counts show `0`.
- **Issues:** Category cards call `navigate('Shop')` without a category. Hardcoded category names are plural (`Designer Sarees`) while stored listing categories are singular (`Designer Saree`), so counts stay `0`. “Currently Available” shows categories, not listing cards.

## Shop

- **Purpose:** Search and filter the catalog.
- **API:** `GET /listings` (full list, client-side filter), `GET /listings/filters`.
- **Actions:** Search, category chips, condition chips, open detail, wishlist heart, pull-to-refresh, infinite scroll (client page size 8).
- **Empty:** “No listings uploaded yet” or “No pieces match”.
- **Issues:** Filter fetch errors are swallowed. Changing search/filter does not reset the visible page count. Backend already supports server-side `search`/`category`/`condition`, but the app filters locally.

## Product Detail

- **Purpose:** Gallery, badges, measurements, share, wishlist, request price.
- **API:** `GET /listings/:id` (uses route `id`, which is taken from `listing._id`).
- **Actions:** Back, heart, swipe photos, measurements accordion, share sheet, Request Price.
- **Sold:** CTA disabled, “Found Its Home”.
- **Issues:** If `id` is missing, fetch is skipped. Fetch errors are swallowed; without `initial` listing the screen stays on the loader forever. Back/heart buttons use a fixed `top: 44` instead of safe-area insets. No error/retry UI.

## Price Request

- **Purpose:** Save a buyer enquiry, then offer Instagram follow/DM.
- **API:** `POST /enquiries` with `listingId`, `buyerName`, `instagramHandle`, `sizePreference`, `message`.
- **Validation:** Name and Instagram required.
- **Success:** Confirmation + Instagram links + Close (`popToTop`).
- **Issues:** Missing listing still allows submit with `listingId: undefined`. API error text is discarded. No keyboard offset on Android. Close is a `Text` press target.

## Sell

- **Purpose:** Explain consignment and open the submission form.
- **API:** none
- **Actions:** Two “Submit Your Piece” buttons → `SubmissionForm`.
- **States:** Static; no loading/error.

## Submission Form

- **Purpose:** Seller intake.
- **API:** `POST /submissions` multipart.
- **Steps:** Seller → Piece → Condition/price → Photos.
- **Validation:** Name/city; category/designer/colour; original and expected price; three photos. Video optional.
- **Issues:** No media-library permission request. Prices are not checked as numbers. Category is free text, so it may not match shop filters. API error body is ignored. Photo picker failures are uncaught. Web form collects more required verification fields; mobile is a shorter subset. Axios sets `Content-Type: multipart/form-data` without a boundary, which can break uploads.

## Saved / Wishlist

- **Purpose:** Show locally saved pieces.
- **API:** `GET /listings`, then filter by stored IDs.
- **Empty:** Illustrated empty state + Discover Pieces.
- **Issues:** API failure is treated as an empty wishlist. Relies on `_id`. No error/retry.

## About

- **Purpose:** Brand story and Instagram.
- **API:** none
- **Actions:** Follow Instagram.
- **Issues:** `Linking.openURL` has no failure handling. Version is hardcoded `V1.0.0`.

## Cross-cutting

| Concern | Status |
|---|---|
| Auth / logout / session | Not in mobile scope |
| Deep links | Scheme `taravee` declared; no in-app linking config |
| Offline | `OfflineBanner` exists but is unused |
| Push notifications | Not implemented |
| Admin | Web only |

## Disconnected workflows

1. Home categories do not open a filtered Shop.
2. Public listing JSON from Sequelize `PUBLIC_ATTRIBUTES` includes `id` and, when attributes are restricted, omitted `_id` in a local model check. The app keys everything off `_id`.
3. Production catalog is currently empty, so Shop/Home/Saved cannot be fully exercised against live data.
4. Wishlist table exists on the server but neither web nor mobile sync to it.
