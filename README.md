# Gray Lake Builders

Static Astro site (`site/`) plus a standalone Sanity Studio (`studio/`), the
same setup as the JB Construction site. The hero copy comes from Sanity at
build time; everything else on the page is still markup.

## Structure

    site/src/pages/index.astro    the homepage, reads Sanity at build time
    site/src/theme.js             colours + images, the per-brand swap file
    site/src/styles/tokens.css    every other design value (the fixed system)
    site/src/lib/themeStyles.js   turns theme.js into CSS custom properties
    site/src/styles/global.css    component styles, built only from tokens
    site/src/components/icons/    the system icons (arrow, phone, chevron, star)
    site/src/content/defaults.js  default copy: hero CTAs and the whole form
    site/src/scripts/site.js      mobile nav panel + hero photo/white seam
    site/src/lib/sanity.js        Sanity client + homePage query with fallbacks
    site/public/assets/           hero photo, owner cutout, logo, Google mark
    studio/                       Sanity Studio: config, schema, structure

## Theming

The design is split into two layers:

- **`theme.js` — what changes per brand.** 15 semantic colours (`accent`,
  `surface`, `ink`, `scrim`, …) and the images (hero photo, owner cutout, logo,
  rating icon). This is the only file to edit to re-skin the site.
- **`tokens.css` — what doesn't.** Type families, weights, sizes, tracking,
  radii, borders, shadows, spacing, z-layers and motion.

`globals.css` contains no raw colours and no design values of its own — only
token references, structural keywords (`0`, `100%`, `auto`) and the
breakpoints, which media queries can't read from custom properties.

Colours surface as `--color-<name>` (`accentHover` → `--color-accent-hover`).
Composite tokens — shadows, the hero scrim, the focus ring, the panel's muted
links — are mixed from those colours with `color-mix()`, so they follow a
theme change without being edited.

Images carry the geometry that depends on the file:

- `owner.solidHeight` — how far down the file the solid subject reaches. Soft
  cutout halos below that row are treated as empty, so the subject lands flush
  on the fold (desktop) and meets the card (mobile). Use the image `height` if
  there's no such strip.
- `owner.offsetX` / `displayWidth` — framing, since subjects are rarely centred.
- `logo.filterOnDark` / `filterOnLight` — the logo is recoloured with CSS
  filters over the photo and over the white mobile panel. For a logo that
  already has the right colours, set both to `'none'`.

### Icons

The button arrow, phone handset, dropdown chevron and rating star live in
`site/src/components/icons/` and are part of the fixed system: import them, don't
redraw them. They paint with `currentColor`, so they take the theme's colours.

### Type

- Headings — Fraunces (300), `--font-display`
- Body / UI — Raleway, `--font-body`

Both are loaded from Google Fonts in `site/src/layouts/Layout.astro`; change that URL
together with the family tokens.

## Local development

    cd site && npm install && npm run dev      # http://localhost:4321
    cd studio && npm install && npm run dev    # http://localhost:3333

Each folder reads its own `.env` (see `.env.local.example`). Without a project
id the site still builds on its fallback copy.

Deploying the site: `npm run deploy:staging` in `site/` builds and publishes to
Cloudflare Workers (`site/wrangler.jsonc`), at
https://gray-lake-builders.remodelrevenue.com.

Deploying the Studio: `npm run deploy` in `studio/`. Published content shows on
the site after the next build and deploy.

## Content

### Defaults

`site/src/content/defaults.js` holds the copy the site ships with: the hero heading,
subheading and both button labels, plus the form's heading, subheadline,
every field's label and placeholder, and the submit label. Whatever a project
specifies wins; whatever it leaves out renders the default. The Sanity
fallbacks and the Studio's initial values both import this file, so the three
can't drift apart.

In headings a newline is a desktop line break (ignored on mobile), and an `&`
in the form heading is set in italic.

### Sanity

`homePage` is a singleton: one document with the id `homePage`, opened directly
from the Studio sidebar rather than through a list, with duplicate and delete
removed. It currently carries the hero heading, subheading, and the two CTA
labels; further sections get added to the same document as they are modelled.

Every field falls back to `site/src/content/defaults.js`, so a missing document, a
blank field, or an unreachable Sanity all still render a complete page (see
`site/src/lib/sanity.js`).

## Notes

- Breakpoints (1180px / 1040px / 620px) are literals in `globals.css`; 1040px
  is mirrored in `site/src/scripts/site.js`.
- The desktop nav dropdowns are CSS-only (`:hover` + `:focus-within`). Below
  1040px the same markup becomes a full-screen panel behind a hamburger, and
  the submenu parents expand in place instead. Both paths honour
  `prefers-reduced-motion`.
- Below 1040px the hero photo stops partway down the form and the rest of the
  page is white. `--hero-cut` is measured in `site/src/scripts/site.js` because CSS
  can't see where the card lands from an absolutely positioned backdrop;
  `--hero-overlap` (in `tokens.css`) sets how far the card crosses the seam.
- The hero heading is one string with a newline in it. The newline becomes a
  `<br>` on desktop and is ignored on mobile, where the CSS hides the break.
