# Furnova-web

React storefront for the Furnova furniture store, plus an admin panel where
the shop owner uploads photos and edits the home page without touching code.

- `/`: the store home page (hero slider, categories, products, flash sale,
  deals, promo banners, testimonials, blog, Instagram, FAQ, newsletter, footer)
- `/works`: "Our Works" photo gallery with category filters, search,
  animated grid and a full-screen viewer (swipe / arrow keys).
  `/works?category=Bedroom` opens it pre-filtered.
- `/admin`: admin panel (password from the backend's `ADMIN_PASSWORD`)

## Run locally

Start [Furnova-backend](https://github.com/Ramsi97/Furnova-backend) on port
4000 first, then:

```bash
npm install
npm run dev     # http://localhost:5173
```

The dev server proxies `/api` and `/uploads` to `http://localhost:4000`.

## Production

```bash
npm run build   # static files in dist/
```

Serve `dist/` with a fallback to `index.html` (needed for `/admin` routes).
Either serve it on the same domain as the API (proxy `/api` and `/uploads` to
the backend), or build with `VITE_API_URL=https://api.example.com` and add the
site's address to the backend's `CORS_ORIGIN`.

## Admin panel

- **Overview** lists every home-page section and shows which ones still need photos.
- Each section has **Add new**, **edit** (click a row), **delete** (asks first)
  and **move up/down** to change the order on the page.
- Photos: click the image box or drag a file onto it. You can also paste a link
  to an image instead.
- **Store Settings**: logo, hero text, flash sale timer and photos, newsletter
  text, contact details and social links.
- **Our Works**: **Upload many photos** adds one entry per photo (titled from
  the file name); then click each to set its category, which creates the filter buttons.
- **Subscribers**: newsletter sign-ups, with a button to copy all emails.

To make a new field editable, add it to `src/admin/schema.js` and use it in
the matching component in `src/components/store/`.

## Structure

```
src/
  pages/Home.jsx            store home page (puts the sections together)
  components/store/         one file per home-page section
  admin/                    admin panel (schema.js describes every editable field)
  lib/api.js                API calls, image URLs, admin token
```
