# Reading list: teal-redesign

The spec
- `docs/pare/teal-redesign/mockups/Mural-leaders.dc.html`: the approved home page. Layout, colours, type sizes and every word are literal in it. Image URLs (`/_blob/...`) only work on the canvas.
- `docs/pare/teal-redesign/mockups/Project-futave.dc.html`: the approved project page, filled in for FutAve. The template for TheraBasics and Pare.

This repo
- `CLAUDE.md`: conventions (single sources of truth, component pattern, vanilla CSS with tokens). Its design section describes the look being replaced.
- `.impeccable.md`: the old design direction, to be rewritten.
- `src/styles/global.css`: every design token; all of them are replaced.
- `src/layouts/BaseLayout.astro`: document shell, font loading, meta.
- `src/data/site.js`: nav, store links (`APP_LINKS`), `SOCIALS`, footer columns.
- `src/data/caseStudies.js`: the product model; FutAve's problem, tradeoff and different fields are the approved copy's source.
- `src/pages/index.astro`, `src/pages/projects/index.astro`, `src/pages/contact.astro`: replaced or redirected.
- `src/pages/about.astro`: the longer 3gforfree story the home page links to.
- `src/pages/writing.astro`, `src/pages/writing/[slug].astro`, `src/content/writing/build-it-to-run-without-you.md`: the essay "How I lead" links to.
- `src/components/*.astro`: SiteNav, SiteFooter, PageHeader, Plate, CaseStudyRow, StoreBadges, SocialIcon.
- `astro.config.mjs`: static build, no adapter.

Facts for the other two project pages
- `~/dev/pare/README.md`, `~/dev/pare/CHANGELOG.md`, `~/dev/pare/docs/runs.md`, `~/dev/pare/docs/images/`.
- `~/dev/therabasics/README.md`, `~/dev/therabasics/PRODUCT.md`, `~/dev/therabasics/store-upload-2.0.0-nov23/`.

Images
- `public/photos/glasses-portrait.jpg` (hero), `pinterest-seated-full.jpg` or `stool-seated.jpg` (founder), `pinterest-standing.jpg` (outside work), `public/3gforfree-site.png`.
- `~/dev/futave-apps/apps/mobile/store-assets/social/2026-10-duo-launch/` (light 01-03 cover, 01-02 home feature, dark 03-04 Lineup Builder; its README has alt text).
- `~/dev/futave-apps/artifacts/store-screenshots/2026-12-06/captures/web-match-19722724-340w@4x.png`.
- `~/dev/therabasics/store-upload-2.0.0-nov23/captures/`.

Ian's résumé
- `~/Downloads/Ian Dunn Resume.pdf` (sent 2026-12-09). Carries a phone number; never copy that into the repo.
