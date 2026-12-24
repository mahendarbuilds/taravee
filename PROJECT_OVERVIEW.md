# Taravee Mobile — Project Overview

## Purpose

Taravee Studio is a curated marketplace for authenticated pre-loved designer fashion. The mobile app is the buyer/seller client: browse pieces, save a wishlist, request a price over Instagram, and submit a piece for verification. There is no buyer/seller login. Admin authentication exists only on the web/admin API.

Tagline: **Once Loved. Forever Elegant.**

## Repositories

| Location | Role |
|---|---|
| This repo (`taravee m1`) | Expo React Native mobile app |
| Sibling `../Taravee/server` | Node/Express + MySQL API used by web and mobile |
| Sibling `../Taravee/client` | React web app with the same public workflows plus admin |

The mobile workspace does not contain backend source. Backend findings come from the sibling repo and the live API at `http://13.207.107.167:5000`.

## Technology stack

### Mobile

- Expo SDK 58, React 19.3.0, React Native 0.88.2
- React Navigation 6: native stack + bottom tabs
- Axios for HTTP
- AsyncStorage for a local wishlist
- expo-font, expo-image-picker, expo-linear-gradient, expo-status-bar, expo-splash-screen
- Custom design tokens in `src/theme.js` (ivory/gold palette, Cinzel / Tangerine / Plus Jakarta Sans)
- NativeWind/Tailwind files exist but are unused; UI is StyleSheet-based

### Backend (sibling)

- Express, Sequelize, MySQL
- JWT admin auth
- Multer disk uploads served from `/uploads`
- Public routes: listings, filters, enquiries, submissions, health, page-view tracking

## Folder structure (mobile)

```
App.js                      Font loading, navigation container, safe area
app.json                    Expo config (SDK 58)
src/api.js                  Axios client and media URL helpers
src/config.js               API base URL
src/theme.js                Colors, type, Instagram helpers
src/navigation/index.js     Splash → tabs → detail / forms
src/store/wishlist.js       Local wishlist pub/sub
src/components/             Header, product card, shared UI
src/screens/                Splash, Home, Shop, Sell, Saved, About, Detail, Price Request, Submission
src/assets/                 Logo, category/hero images, fonts
android/                    Checked-in native Android project (pre-SDK-58 vintage)
```

There is no `ios/` directory. iOS currently runs through Expo Go or a future prebuild.

## Architecture

```
Splash (2.5s)
  └─ Tabs
       ├─ Home     GET /listings
       ├─ Shop     GET /listings, GET /listings/filters
       ├─ Sell     static + navigate to SubmissionForm
       ├─ Saved    AsyncStorage IDs + GET /listings
       └─ About    static
  └─ ProductDetail GET /listings/:id
  └─ PriceRequest  POST /enquiries
  └─ SubmissionForm POST /submissions (multipart)
```

State is local React state plus a module-level wishlist store. There is no Redux/Query cache and no auth session.

## Business workflows

1. **Browse** — Home and Shop load live/sold listings. Prices are never shown; every piece is “Price on enquiry”.
2. **Save** — Heart toggles a listing ID in AsyncStorage.
3. **Enquire** — Buyer submits name + Instagram handle. Team replies on Instagram. Optional DM deep link.
4. **Sell** — Seller completes a 4-step form with required front/back/detail photos and optional video.

## API connection

Default base URL in `src/config.js`:

`http://13.207.107.167:5000/api`

Override with `EXPO_PUBLIC_API_URL`. Media URLs are resolved against the same host without `/api`.

Live check on 2026-12-24:

- `GET /api/health` → 200
- `GET /api/listings` → `[]` (empty catalog on the deployed server)
- Local MySQL `taravee_studio` has 1 live listing used for development

## Authentication

The mobile app has no login, registration, logout, or session expiry. Those flows exist only for web admin (`POST /api/auth/login`). Wishlist is device-local.

## Android / iOS

- Android package: `studio.taravee.app`
- Cleartext HTTP is enabled because the current API is HTTP
- iOS bundle ID: `studio.taravee.app`
- Photo library access is required for seller uploads
- No EAS config, no store signing setup, no automated tests

## Environment

- Node 26 is available locally
- No `.env` in the mobile repo
- README still describes an older `mobile/` path and a dark theme; the current UI is light ivory/gold

## Build and deployment

Scripts: `npm start`, `npm run android` (`expo run:android`), `npm run ios` (`expo run:ios`), `npm run web`.

Production store builds are not configured. Expo Go is the current run path. The checked-in `android/` folder was generated for an earlier SDK and is not the source of truth until prebuild is rerun.
