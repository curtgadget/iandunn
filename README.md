# iandunn.net

Ian Dunn's personal site. A portfolio built with [Astro](https://astro.build)
and deployed as a static site to Cloudflare Pages.

## Pages

- Home (`/`): hero, the career record, how I lead, the founder years, what I
  build, outside work, and the close
- Project pages: `/projects/futave`, `/projects/therabasics`, `/projects/pare`
- About (`/about`): the longer 3gforfree story
- Writing (`/writing`) and one page per essay
- A 404 page

The old `/projects` and `/contact` addresses forward to the matching home-page
sections.

## Local development

Requires Node 18.20+, 20.3+, or 22+.

```sh
npm install
npm run dev        # dev server at http://localhost:4321
npm run build      # static output to dist/
npm run preview    # serve the production build locally
npm run resume     # reprint public/ian-dunn-resume.pdf from resume/resume.html
npm run images     # re-cut product images from Ian's other repos
```

No environment variables are needed; every page builds from data in the repo.
`npm run resume` needs Google Chrome; `npm run images` needs the FutAve,
TheraBasics and Pare repos checked out under `~/dev`. Neither runs during a
deploy: their output is committed.

## Deployment

`npm run build` produces a fully static `dist/` folder. It deploys to
Cloudflare Pages with no adapter. Cloudflare serves `dist/404.html` for
unknown routes automatically.

## Project structure

```
src/
  layouts/     BaseLayout: document shell, fonts, meta tags
  components/  SiteNav, SiteClose, PageHeader, ArchPortrait, RecordTable,
               ProjectFeature, ProjectPage, StoreBadges
  pages/       index, about, writing, writing/[slug], projects/[id], 404
  data/        site.js: links, the career record, principles, outside work
               caseStudies.js: the products, and each project page's content
               types.ts: the shape of caseStudies.js
  assets/      portraits and product images, served as resized WebP
  styles/      global.css: design tokens
  content/     writing/: the essays (markdown)
resume/        resume.html: the source of the résumé PDF
scripts/       prepare-images.mjs, build-resume.mjs
public/        badges, favicon, the résumé PDF
```

## Design

Deep teal, blush, plaster and brass, with Fraunces for display and Figtree
for everything else. Portraits sit in arch frames. Brass is for small labels
and primary buttons; black appears only behind FutAve's product section.

Colors, fonts and widths are CSS custom properties in `src/styles/global.css`.
Change a token there and it updates across the whole site. The design
direction is recorded in `.impeccable.md`; the approved artboards are in
`docs/pare/teal-redesign/mockups/`.
