# Taravee Studio — Mobile App

Cross-platform React Native (Expo) app for Taravee Studio. Light ivory and gold theme, connected to the same MySQL-backed API as the web app.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go for SDK 58, or press `i` / `a` for a simulator.

## API connection

The app talks to the Node/MySQL server. Set the base URL in [src/config.js](src/config.js) or via `EXPO_PUBLIC_API_URL`:

- iOS simulator: `http://localhost:5000/api`
- Android emulator: `http://10.0.2.2:5000/api`
- Physical device: `http://<your-computer-LAN-ip>:5000/api`

```bash
EXPO_PUBLIC_API_URL=http://192.168.1.20:5000/api npx expo start
```

The current default points at the deployed HTTP API. Production store builds should use an HTTPS API URL.

## Screens

Splash → Bottom tabs (Home · Shop · Sell · Saved · About) with Product Detail, Price Request, and the multi-step Submission Form in the stack.

- **Home** — hero banner, category scroller, category grid, sustainability + Instagram cards
- **Shop** — search, category/condition chips, 2-column grid, pull-to-refresh, client paging
- **Product Detail** — gallery, badges, measurements, share, wishlist, Request Price
- **Price Request** — name / Instagram / size / message → enquiry API → Instagram DM
- **Sell** — how-it-works + Submit Your Piece
- **Submission Form** — multi-step with photo and video pickers
- **Saved** — wishlist stored locally with AsyncStorage
- **About** — brand story, Instagram link, version

## Tests

```bash
npm test
```

See `DEPLOYMENT_GUIDE.md` and `TARAVEE_DEVELOPMENT_PROGRESS.md` for release notes and remaining blockers.
