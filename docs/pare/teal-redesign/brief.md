# teal-redesign

## What and why

iandunn.net is rebuilt to the design Ian approved on 2026-12-09: deep teal, blush, plaster and brass, Fraunces and Figtree, portraits in arch frames. The audience is people hiring engineering leaders, so the career record and "How I lead" come first and the side products are proof. The spec is two artboards saved in `mockups/`: `Mural-leaders.dc.html` (home) and `Project-futave.dc.html` (the project-page template, filled in for FutAve). The look and the words in them are settled. This run covers how to build it. It replaces the unmerged November redesign (curtgadget/iandunn PR 14).

## Decisions

| Decision | Answer | Decided by |
| --- | --- | --- |
| Size | Medium. Two reviewers read the plan once. They check it can be built, not that it will be liked; that was checked on the canvas. | Pare |
| Look and copy | The two approved artboards, not reopened. | Ian, 2026-12-09 |
| Spotify row | "Engineering manager", "Eight full stack engineers in the Music mission, building the merchandise surfaces in the Spotify app, grown from six.", "2023 to 2024". | Ian (d1), facts from his résumé |
| NBCUniversal row | Show the move from tech lead to senior director, without naming Gorilla Logic. Built as designed: "Tech lead, then senior director of engineering", "2016 to 2021". | Ian (d2, his own words) |
| Pinterest title | Table: "Senior manager, solutions engineering", "2024 to now". The line above the headline stays "Engineering manager at Pinterest · Los Angeles". | Ian (d3) |
| Résumé contact details | LinkedIn and iandunn.net only. No phone, no email address in the file. | Ian (d4) |
| First real screen | No stop. A capture of the built home page is sent to Ian and building carries on; what he says is fixed before the pull request opens. | Ian (d5) |
| Model | Fable 5.2 planned it; Opus 5.5 builds it, since Fable reached its limit. | Ian, 2026-12-09 |
| Résumé PDF and Gorilla Logic | Kept as Ian wrote it: the PDF names Gorilla Logic; the site's table does not. | Ian (preview, c1) |
| Shipping | One branch, one pull request into `main`, one commit per phase, not merged. | The task that started the run |
| Routing | `/projects/futave`, `/projects/therabasics`, `/projects/pare` from one template. `/projects` and `/contact` forward to `/#build` and `/#contact`. | Pare |
| Other pages | `/about` (the longer 3gforfree story), `/writing`, the essay and the 404 stay and are restyled. The header keeps only the artboard's links. | Pare |
| Data | Record, the three things Ian tells his team, outside-work rows and every link in `src/data/site.js`. Products in `src/data/caseStudies.js`. | Pare |
| Résumé file | Rebuilt as a PDF from an HTML source in the repo, Ian's wording and order unchanged, regenerated with one command. All three buttons download it. | Pare |
| Images | Copied into `src/assets`, cut to the artboards' crops, served resized as WebP by Astro. No captions. | Pare |
| Fonts | Fraunces and Figtree from Google Fonts, as today's fonts load. | Pare |
| Phone layout | One column, full-width buttons. Header: name and Book a call on one row, the four links on a second. No script. | Pare |
| Email | Linked with `mailto:`, never printed. Book a call opens the existing Google Calendar page. | The task |
| Small projects | Center Ref links to centerref.com. Stonefold is not a link. | Pare |
| TheraBasics and Pare pages | Their own words, from facts in their repos, shown on the preview page before building. | Pare |
| Docs | `CLAUDE.md`, `.impeccable.md` and `README.md` rewritten for the new direction. | The task |

## Turned down

- Naming Gorilla Logic in the NBCUniversal role: Ian chose not to.
- "Senior manager, solutions engineering" above the headline: a long first line. Table only.
- Keeping an email address on the résumé: a PDF is easy to scrape.
- A stop after the home page: the look was approved on full mock-ups hours earlier.
- One pull request per phase: every merge to `main` deploys.
- Self-hosted fonts: a new dependency for no visible change. Cheap to do later.
- A menu button on phones: needs script for four links.
- A `/projects` index page: the home page's "What I build" section is the index.
- Folding `/about` into the home page: the artboard's founder section is short on purpose and links out.

## Not doing

- No change to the essay's words or the 3gforfree story's words.
- No new project pages for Center Ref or Stonefold.
- No dedicated link-preview image; the portrait stays as the stopgap.
- No analytics, no forms, no adapter. The site stays static.
- The custom domain cutover is separate.

## How we will know it worked

- `npm run build` passes under TypeScript strict.
- The home page matches `Mural-leaders.dc.html` section for section, and `/projects/futave` matches `Project-futave.dc.html`, at 1440 wide.
- Every page holds together at 1440, 1024, 768 and 390 wide with no sideways scroll.
- Every link lands; every image has alt text; no image has a caption under it.
- The résumé PDF contains no phone number and no email address.
- The `design-taste-frontend` finish gate has been run and its result reported.
- A pull request is open with what matches, what changed and why, and what Ian still owes.

## Still owed by Ian

- The month he left Spotify. The rebuilt résumé says "Jul 2023 - 2024" until he gives it.
- A read of the TheraBasics page by Raven Barrow, if he wants one: it is new public copy about TheraBasics.
- Confirmation of the TheraBasics "How it's built" table. Its README says Supabase; its packages say Postgres with Drizzle and Amazon Cognito. The table follows the packages.

## Outcome

2026-12-09. Built in four phases on `claude/hopeful-cerf-dfc4ae`, one commit each, in one pull request into `main`, not merged: the teal home page from `mockups/Mural-leaders.dc.html`, `/projects/futave`, `/projects/therabasics` and `/projects/pare` from one template (`mockups/Project-futave.dc.html`), About, Writing, the essay and the 404 restyled, and `public/ian-dunn-resume.pdf` printed from `resume/resume.html` by `npm run resume`.

Changed during the build:

- Fable 5.2 reached its limit after planning, so Opus 5.5 built every phase (Ian).
- The résumé PDF keeps Gorilla Logic, as Ian's own résumé does; the site's table does not name it (Ian, on the preview page).
- Focus rings take a colour per ground, and smooth scrolling is gone, after the finish gate found focus too faint or out of view.
- The product shots on phones keep their own proportions; a 4:3 crop blurred them.
- The `design-taste-frontend` finish gate was run on the home page and the three project pages. Its real defects were fixed; its remaining FAILs ask for the skill's own house layout (one screen per section, one heading per section, every row edge to edge, a hero entrance and a dealt moment), which the approved artboards do not follow. They are listed in the pull request, not fixed.

Settled after the pull request opened (Ian): Spotify ended in March 2024, so the resume reads "Jul 2023 - Mar 2024"; TheraBasics' stack table is right (it does not use Supabase); Raven Barrow signed off on the TheraBasics page; the footer keeps only LinkedIn and GitHub; the close reads "Say hello"; "resume" is spelled without accents. Waiting on Ian: the merge.
