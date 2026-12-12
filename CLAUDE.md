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

## Look & feel: comic book

Everything is styled as comic-book panels. Tokens are CSS variables at the top of the comic section of `src/style.css`.

- **Colors:** navy `#0B2C39` (sampled from the logo; outlines, shadows, text on stickers, footer), logo blue `#69B9DD`, logo green `#108268`, sticker yellow `--yellow` `#FFE9A6`. Panel pastels: sky `#CDE6FF`, mint `#C9F2E1`, peach `#FFD8C6`, lavender `#E2D9FF`.
- **Fonts:** Bangers for stickers, buttons, panel titles, captions, with `letter-spacing: .14em` everywhere it is used. Fredoka (600) for h1/h2 and the top menu. Baloo 2 for all body text (1.2rem, one size and color site-wide, 12px / `mt-3` between paragraphs).
- **Panels:** thick navy outline (3-4px), square corners (no rounding, buttons included), extruded shadow built from 1px steps (`--sh-N` variables) in navy, halftone dot background, slight alternating tilt (`rotate`, not `transform`, so it doesn't clash with the fade-in).
- **Vocabulary the user uses:** *panel* (framed card), *number box* (white square in a panel's top-left corner), *caption box* (white text block inside a panel, with a navy top border), *sticker* (yellow label like "Nos services"), *to-do panel* (the "Pourquoi nous choisir ?" checklist).
- **Layout widths:** Nos services and Demande d'offre use `max-w-[92rem]`; other sections `max-w-6xl`. Services are 2 per row from `lg`, the last one centered at half width. 32px between sticker, headline and content.
- **Mobile:** hero logo comes first (`order-first`). In the service panels the caption box touches the outline (no side or bottom padding).

## Gotchas

- `src/style.css` grew by appending override blocks, so later rules win. Before changing a style, search the file for all rules on that selector and edit the last one.
- Tilted elements get a smoothing fix (`backface-visibility: hidden`, transparent outline) against jagged edges. Panel backgrounds use `background-clip: padding-box` so the fill doesn't show under the outline.
- Console error `background-redux-new.js` comes from a browser extension, not the site.
