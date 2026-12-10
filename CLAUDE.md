# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`iandunn.net` — Ian Dunn's personal portfolio, an Astro 5 static site deployed to
Cloudflare Pages with **no adapter** (`dist/` is served directly). Every page is
prerendered to plain HTML; there is no runtime server.

## Commands

```sh
npm install
npm run dev        # dev server at http://localhost:4321
npm run build      # static output to dist/
npm run preview    # serve the production build locally
```

Requires Node 18.20+, 20.3+, or 22+. There is **no test or lint tooling** — the
only quality gate is `astro build` succeeding (`tsconfig.json` extends
`astro/tsconfigs/strict`, but `astro build` does not type-check; `astro check`
would need `@astrojs/check`, which is not installed).

Two scripts make committed files, and neither runs during a deploy:
`npm run resume` reprints `public/ian-dunn-resume.pdf` from `resume/resume.html`
with headless Chrome and refuses the result if it carries a phone number or an
email address; `npm run images` re-cuts the product images into `src/assets/`
from Ian's other repos under `~/dev`.

The build needs no environment variables; every page renders from data in the
repo.

## Architecture & conventions

**Single sources of truth — edit these, don't hardcode:**

- `src/data/site.js` — every link (`LINKS`: call, email, résumé, LinkedIn),
  store links (`APP_LINKS`), nav items, socials, the career record (`RECORD`),
  the three principles and the outside-work rows. Shared so the header, the
  close and the pages never drift.
- `src/data/caseStudies.js` — one entry per product. Home renders the three
  `featured` entries as equal features and the rest as small entries. Each
  featured entry's `page` holds its whole `/projects/<id>` page; the template is
  `src/components/ProjectPage.astro`. Its shape is `src/data/types.ts`. Copy
  edits happen here, once.
- `src/styles/global.css` — all design tokens as CSS custom properties
  (palette, fonts, widths, section spacing) plus the shared classes (`.wrap`,
  `.btn` variants, `.h-section`, `.label`, `.ground-*`). Change a token here and
  it updates sitewide.

**Component pattern** (`src/components/*.astro`): frontmatter `interface Props`
with destructured `Astro.props`, markup, then a scoped `<style>` block. Styling is
**vanilla CSS referencing the global tokens** — no Tailwind, no CSS framework.
Use `var(--token)` rather than literal colors/fonts.

**Layout**: `src/layouts/BaseLayout.astro` is the document shell (meta, Open Graph,
canonical URL, font loading, skip link). Pages compose `BaseLayout` + `SiteNav` +
content + `SiteClose` (the brass close and footer, `#contact`, which the header's
Book a call jumps to). Pass `ground="teal"` to `BaseLayout` for pages that open on
teal, and `current="build"` to `SiteNav` on project pages. Long pages open with
`PageHeader`, the teal band.

**Images** live in `src/assets/` and render through `astro:assets` (`<Image>`), so
they ship as resized WebP. Every image has alt text; no image has a caption.

**Content**: shared data lives in `src/data/`; one-off page copy sits in the page.
Essays are the `writing` content collection (`src/content/writing/*.md`).

## Design constraints (from `.impeccable.md`)

When touching UI, respect the approved teal direction (9 December 2026; the
artboards are in `docs/pare/teal-redesign/mockups/`). These are explicit
decisions, not defaults:

- **Audience**: people hiring engineering leaders. The record and how Ian leads
  come first; the products are proof.
- **Palette**: deep teal `--teal` (main ground), `--teal-ink` (text on light),
  `--blush`, `--plaster`, and `--brass` held for small labels and primary
  buttons (plus the closing panel). `--black` appears **only** behind FutAve's
  product section.
- **No olive or sage** (they belong to TheraBasics) and **no violet**.
- **Fonts**: Fraunces (display) + Figtree (body, labels, buttons), both from
  Google Fonts. No monospace anywhere.
- Portraits sit in **arch frames** (`ArchPortrait`).
- **Plain speech over cleverness**: first person, matter of fact, direct
  section titles, no sweeping statements, no standalone big numbers.
- Italic serif only for a product's tagline. Real screens only; no invented
  data; no captions under images.
- **Never print Ian's email address** — link it (`LINKS.email`). The public
  résumé carries LinkedIn and iandunn.net only: no phone, no address, no email.
