# Taravee — Backend and API Audit

Backend source is **not** in this mobile workspace. It was inspected at `/Users/apple/Documents/GitHub/Taravee/server`. Live API: `http://13.207.107.167:5000`.

This mobile project will not change backend code. Backend issues are recorded for integration and production risk.

## Live checks (2026-12-24)

| Request | Result |
|---|---|
| `GET /api/health` | 200 `{ status: 'ok' }` |
| `GET /api/listings` | 200 `[]` |
| `GET /api/listings/filters` | 200 empty arrays |
| `GET /api/listings/1` | 404 Listing not found |
| HTTPS | Not available; HTTP only |
| Local MySQL | 1 live listing (`Designer Saree`), empty photos |

## Public endpoints used by mobile

| Mobile call | Backend | Match |
|---|---|---|
| `GET /listings` | Public live+sold list, no price | Yes, but empty in production |
| `GET /listings/filters` | Distinct categories/conditions/etc. | Yes |
| `GET /listings/:id` | Public listing or 404 | Yes |
| `POST /enquiries` | Requires name + Instagram | Yes |
| `POST /submissions` | Requires front/back/detail photos | Yes |

Unused by mobile: auth, admin CRUD, stats, enquiry export, `POST /listings/:id/enquire`.

## Serialization

`Listing.PUBLIC_ATTRIBUTES` lists `id` and not `_id`. A local `findAll({ attributes: PUBLIC_ATTRIBUTES })` returned objects with `id` and **without** `_id`. Unrestricted `toJSON()` still includes virtual `_id`.

Web and mobile both read `listing._id`. If production uses the same restricted attributes, both clients break when listings exist. Mobile must accept `id` or `_id`. The durable backend fix is to add `_id` (or `id`) consistently to public JSON.

## Validation and errors

- Enquiries: name + Instagram required. No format check on the handle.
- Submissions: required photos checked; `fullName`/`city`/`category` are model `allowNull: false`, but the route returns a generic 400 with `err.message`.
- Multer fileFilter rejects a file by skipping it (`cb(null, false)`), which can look like a missing photo.
- HEIC is allowed by MIME list; some devices send `image/jpg` or empty type.
- Errors often include raw `err.message`.

## Auth / security

- Admin JWT; default secret fallback `taravee-dev-secret`.
- Default admin password in `.env.example` and auto-seed logic.
- CORS origin defaults to `true` (reflect any origin).
- Public POST endpoints have no rate limit.
- `sequelize.sync({ alter: true })` on boot.
- Uploads stored on local disk, served statically.
- No HTTPS on the current public host.

These backend security items are out of scope for mobile code changes and remain blockers for a hardened production launch.

## Pagination

`GET /listings` returns the full array. Mobile paginates on the client. Acceptable while the catalog is small.

## Wishlist

`Wishlist` model exists for device-id sync, but there are no wishlist routes. Mobile correctly uses AsyncStorage, matching the web app’s localStorage.

## File uploads

Mobile sends `photo_front`, `photo_back`, `photo_detail`, optional `video`, plus text fields and `preferredContact=instagram`. That matches the public submission route.

## Limitation

Production currently has no public listings, so end-to-end browse/detail/enquire against the deployed API can only be tested as empty states until catalog data is published. Local DB has one listing, but the local API server was not running during this audit.
