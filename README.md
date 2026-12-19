# Varanasi Royal Event – React Website

A multi-page luxury event-management website built with **React (Vite) + React Router**.
Styling is written in JavaScript (`src/styles.jsx`, CSS-in-JS) – there is no `.css` file.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

> The `dist/` folder must be served over http (Netlify, GitHub Pages, `npm run preview`).
> Double-clicking `dist/index.html` will not work, because browsers block module scripts on `file://`.

## Deploy
- **Netlify:** build command `npm run build`, publish directory `dist` (or drag the `dist` folder in).
- **GitHub Pages:** upload the contents of `dist/` to your Pages branch. The site uses hash routing (`#/about`), so no server rewrite rules are needed, and `base` is `./` so it works in a sub-folder.

## Pages (routes)
| Page | Route |
|---|---|
| Home | `#/` |
| About Us | `#/about` |
| Our Services | `#/services` |
| Wedding Planning | `#/wedding` |
| Destination Wedding | `#/destination-wedding` |
| Corporate Events | `#/corporate` |
| Birthday & Private Parties | `#/parties` |
| Gallery (filters + lightbox) | `#/gallery` |
| Our Portfolio | `#/portfolio` |
| Contact Us (form + Google Map) | `#/contact` |

## Customise
- **Business details, social links, services, FAQs, testimonials, portfolio:** `src/data.js`
- **Colours, fonts, spacing:** variables at the top of `src/styles.jsx`
- **Shared header / footer / WhatsApp button:** `src/components/Layout.jsx`
- **Form (validation + mailto):** `src/components/InquiryForm.jsx`

## Replacing the artwork with real photos
The sandbox this project was built in could not download photographs, so every image slot shows
generated SVG artwork instead of a broken link. To use real photos:
1. Put your photos in `public/images/` (e.g. `public/images/mandap-1.jpg`).
2. In `src/data.js`, add `photo: "./images/mandap-1.jpg"` to any `GALLERY` entry. It replaces the artwork in the gallery and lightbox.
3. For other slots (hero, cards, portfolio), pass `photo="./images/..."` to the `<Art />` component where it is used.
Use photos you own or have a licence for, and compress them (about 1600px wide, under 300 KB) for fast loading.

## Content to review before launch
The testimonials, featured events and portfolio entries are **sample text**. Replace them with your real clients and projects. Social links in `src/data.js` are placeholders.

## SEO note
Each page sets its own title and meta description. Because this is a client-rendered React app, search engines see the content after running JavaScript; for the strongest SEO, consider pre-rendering later.
