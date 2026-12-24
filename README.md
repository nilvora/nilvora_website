# Nilvora Website — Premium Editorial Landing Page

Static frontend for Nilvora. The redesign keeps the existing no-framework architecture and all policy routes.

## Stack and structure
- `index.html` — redesigned landing page
- `css/styles.css` — centralized CSS design tokens, responsive layouts, RTL styles and reduced-motion support
- `js/main.js` — mobile navigation, EN/AR switching, header state and progressive reveal
- `js/images.js` — centralized image map for local optimized assets, Nilvora-owned public media URLs and documented placeholders
- `images/` — six optimized supplied WebP assets
- `assets/` — existing Nilvora logo and original supporting assets
- `policies/` — existing terms, privacy and cancellation/refund pages (preserved)

## Image map
`js/images.js` is the single source of truth for landing photography.

| Use | Image |
|---|---|
| Hero | `images/nilvora_boats_felucca_sailing.webp` |
| Boats | `https://media.nilvora.online/boat.jpeg` (local Nile-cruise WebP fallback) |
| Stays | `https://media.nilvora.online/bee2.jpeg` (local bedroom WebP fallback) |
| Activities / Nubian day use | `https://media.nilvora.online/dayuse-activity.jpeg` (local activity WebP fallback) |
| Featured Nile panorama | `https://media.nilvora.online/booat2.jpeg` (local panorama WebP fallback) |
| Nile-view lounge | `https://media.nilvora.online/beee.jpeg` (local lounge WebP fallback) |

The user-supplied remote URLs are used as the primary images and have local optimized fallbacks where available. The local originals remain unchanged.

## Photography still required
The following image map entries intentionally remain placeholders:
- `dining`: authentic Nile-side dining
- `crafts`: Nubian handmade crafts
- `spices`: hibiscus, karkadeh, spices and traditional foods
- `gifts`: local keepsakes and handmade gifts

Replace these only after receiving authorized image URLs from the site owner. No stock or generated replacements are used.

## Existing routes and functionality
- Existing policy routes remain: `policies/terms.html`, `policies/privacy.html`, `policies/refunds.html`.
- Existing contact email and phone are retained.
- EN/AR language switch, RTL layout and responsive mobile navigation are retained.
- No unverified navigation destinations have been introduced.

## Local preview
Open `index.html` directly or serve the repository with any static HTTP server. No build step or new dependency is required.

## Implementation boundaries
Frontend-only static content. No Django apps, APIs, models, migrations, authentication, CMS, dashboard or checkout functionality were added.
