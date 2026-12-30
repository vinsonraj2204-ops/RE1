# ESTATE AVENUE Hyderabad — Premium Real Estate Marketplace (Demo)

A Hyderabad-focused, design-led, fully client-side demo real estate marketplace built with React, Vite, Tailwind CSS, Framer Motion, React Three Fiber and React Router.

- 102 illustrative demo listings across 6 categories and 27 Hyderabad localities
- Locality-aware search, filters and Hyderabad collections (Jubilee Hills, Gachibowli, Kokapet, HITEC City, Financial District, Mokila, Tellapur, Banjara Hills)
- Per-locality approximate map positioning and tier-based nearby-landmark content

## Features

- Cinematic animated homepage with interactive 3D hero (React Three Fiber)
- 102 generated demo property listings across 6 categories
- Advanced search & filters (location, category, price, area, BHK, baths, availability, featured, sorting, grid/list view)
- Property detail pages with gallery, lightbox, amenities, map and sticky enquiry panel
- Wishlist & side-by-side comparison (up to 4) persisted in LocalStorage
- Enquiry + site-visit booking forms with validation and demo confirmation
- Admin demo dashboard: property CRUD, enquiry/visit management, wishlist overview, category renaming, stats — all LocalStorage
- Premium navigation, page transitions, scroll progress, loading screen, testimonials, luxury collections

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy (Vercel)

Import the repo in Vercel — framework preset **Vite** is auto-detected. `vercel.json` already includes the SPA rewrite fallback (`/(.*) → /index.html`). No backend or environment variables are required.

> All listings, enquiries and admin data are illustrative demo data stored in the browser's LocalStorage.
