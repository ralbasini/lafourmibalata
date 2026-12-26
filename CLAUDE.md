# La Fourmi Balata — Working Notes

## Stack & Commands

- Vite + Tailwind CSS v3 + vanilla JS. Root: `src/`, public: `public/`, build: `dist/`.
- `npm run dev` — local dev server
- `npm run build` — production build
- Deployed via `.github/workflows/deploy.yml` → GitHub Pages

## Content & assets

- Site copy comes from `private/Proposition_site_internet.docx` (French, Sion/Valais central cleaning company, since 1991). `private/` is untracked: never commit or publish it. All site text stays in French; talk to the user in English.
- Logo source: `private/logo.png` (7050x7164, transparent). Web versions: `public/assets/images/logo-800.webp`, `logo-400.webp`, favicon `public/favicon.png`.
- The contact form is static: it builds a `mailto:` link to info@lafourmibalata.ch (see `src/main.js`). The SREN logo has not been supplied, so the footer only has text.

## Look & feel: clean, professional (redesigned Dec 2026)

The client (Jérémie) disliked the earlier comic-book theme, so the site was redesigned as a clean corporate look. Do not bring back comic elements (stickers, hard shadows, tilts, halftone, Bangers). Same structure and French content as before.

- **Tokens** are CSS variables at the top of `src/style.css`, sampled from the logo: navy `#0B2C39` (text on light, footer), logo blue `#69B9DD` (accents), logo green `#108268` (primary buttons, labels), plus light tints and neutral grays.
- **Fonts:** Sora (600/700, tracking -.03em) for headings, buttons and the brand name, Inter for body text. The heading font is the `--font-head` variable. Loaded from Google Fonts in `src/index.html`.
- **Components:** white cards with a 1px border, 14px radius and a soft shadow; service cards have a blue top accent; section labels are small uppercase green text with a short blue line; buttons are rounded (green filled, navy outlined); the "Pourquoi nous choisir ?" section is one checklist card with green check circles; the form uses standard bordered inputs with a green focus ring.
- **Layout:** every section uses `max-w-6xl`. Services are 2 per row from `lg` with the last card centered at half width. Hero logo is shown directly (no frame) and comes first on mobile (`order-first`).
- Tailwind is used for layout utilities; the look itself lives in `src/style.css` (rewritten from scratch, no override layers).

## Interactive pieces

- **Hero droplets:** `.drops` in `src/index.html` is filled by `src/main.js` with a fixed pseudo-random layout of water beads (styled in `src/style.css`), behind the hero content.
- **Service tiles:** photo background with the title on a dark fade; the text opens with the `+` button (CSS in `src/style.css`, behaviour in `src/main.js`). Grid is 3 columns on desktop (last tile full width), 2 on tablets, 1 on phones with low tiles. Photos are free Pexels stock images in `public/assets/images/services/` (placeholders for real job photos; `exterieur` is a lawn-mower photo).
- **Scratch-to-reveal kitchen (Réalisations):** `#scratch` draws `cuisine-sale.webp` on a canvas over `cuisine-propre.webp`; scratching with mouse or finger erases the canvas. The "dirty" image is a synthetic version made from a free Pexels clean-kitchen photo (grime added by script), not a real photo: replace both files with a real before/after pair of the same kitchen when available (same size and framing).
- **Footer:** the SREN logo is cropped from the logo shown on pronetservices.ch (member must confirm usage); the "Entreprise formatrice" vignette comes from `private/`.

## Checking visual changes

Use Playwright (install it outside the repo, e.g. in the scratchpad) to screenshot `http://localhost:5173/` at 1280px and 390px wide and zoom on details, instead of guessing.

## Gotchas

- Console error `background-redux-new.js` comes from a browser extension, not the site.
- Full-page screenshots may show blank gallery images: they are lazy-loaded.
