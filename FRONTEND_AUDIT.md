# Taravee Mobile — Frontend Audit

Design system: ivory background `#F7F4EE`, gold `#C9A84C`, Cinzel labels, Tangerine headings, Plus Jakarta Sans body. Audit preserves that identity.

## Critical

| ID | Issue | File |
|---|---|---|
| C1 | Screens identify listings with `_id`, but public Sequelize queries restricted to `PUBLIC_ATTRIBUTES` serialize `id` and can omit `_id`. Navigation, keys, wishlist, and enquiry `listingId` then break. | `src/api.js`, all listing screens, sibling `Listing.js` |
| C2 | Product Detail fetch failure with no fallback listing leaves the user on an infinite loader. | `src/screens/ProductDetailScreen.js` |

## High

| ID | Issue | File |
|---|---|---|
| H1 | Home category names do not match stored listing categories (`Designer Sarees` vs `Designer Saree`). | `src/screens/HomeScreen.js` |
| H2 | Home category cards open Shop without applying the category. | `src/screens/HomeScreen.js`, `src/screens/ShopScreen.js` |
| H3 | Wishlist treats API failure as “no saved pieces”. | `src/screens/WishlistScreen.js` |
| H4 | Seller upload does not request photo-library permission. | `src/screens/SubmissionFormScreen.js` |
| H5 | Multipart upload sets `Content-Type` manually, which can drop the boundary. | `src/api.js` |
| H6 | Enquiry/submission errors hide the server message. | Price Request, Submission Form |
| H7 | Production API is cleartext HTTP on a raw IP. Fine for current Expo Go; unsafe for store builds / iOS ATS. | `src/config.js` |
| H8 | Deployed catalog is empty, so browse/enquire cannot be validated on production data. | live API |
| H9 | Checked-in Android project is from an older SDK; no `ios/` folder. | `android/`, `app.json` |

## Medium

| ID | Issue | File |
|---|---|---|
| M1 | Shop filter request fails silently. | `src/screens/ShopScreen.js` |
| M2 | Shop pagination `visible` is not reset when search/filters change. | `src/screens/ShopScreen.js` |
| M3 | Price Request can submit without a listing. | `src/screens/PriceRequestScreen.js` |
| M4 | Submission prices are not validated as positive numbers. | `src/screens/SubmissionFormScreen.js` |
| M5 | Font loading has no error path. | `App.js` |
| M6 | Splash animation loop is not stopped on unmount. | `src/screens/SplashScreen.js` |
| M7 | Detail back/heart ignore safe-area insets. | `src/screens/ProductDetailScreen.js` |
| M8 | `Linking.openURL` failures are unhandled. | Header, Home, About, forms |
| M9 | Image picker errors are uncaught. | `src/screens/SubmissionFormScreen.js` |
| M10 | Android forms lack keyboard avoiding behavior. | Price Request, Submission |
| M11 | README is stale (dark theme, `cd mobile`). | `README.md` |
| M12 | No tests, lint script, or TypeScript in app source. | repo root |

## Low

| ID | Issue | File |
|---|---|---|
| L1 | Unused packages: nativewind, react-native-css, masked-view, reanimated, worklets, playfair fonts. | `package.json` |
| L2 | `OfflineBanner` is unused. | `src/components/ui.js` |
| L3 | Several fonts are bundled but never loaded. | `src/assets/fonts` |
| L4 | Many controls lack accessibility labels. | multiple |
| L5 | Tab labels are hidden; icons have accessibility labels, but selected state is the only extra cue. | navigation |
| L6 | Hardcoded marketing stats (`24h`, `Zero No Fees`). | Home |
| L7 | Double bottom padding from tab scene + screen content. | tabs + screens |
| L8 | Product detail uses `Dimensions.get('window')` once, not live window size. | ProductDetail |

## Performance

- Home and Shop each fetch the full listing array independently.
- Wishlist refetches the full catalog on focus.
- Shop uses `FlatList`; Home uses nested `ScrollView`s, acceptable for small catalogs.
- No image caching library; default `Image` is used.
- Wishlist store copies arrays on every notify, fine at this scale.

## Platform

- Android: cleartext enabled; photo picker needs runtime permission on older APIs; keyboard overlap possible.
- iOS: HTTP API may be blocked in a standalone build; photo permission strings should be present after prebuild.
- Expo Go is the verified run path after the SDK 58 upgrade.

## Design consistency

The light gold/ivory system is consistent across Home, Sell, Saved, About, and header. Shop/detail/forms still use slightly older, tighter styling (smaller titles, simpler cards) but the same palette. No redesign is required.
