# Plan: teal-redesign

Brief: ./brief.md
Pictures: ./mockups (`Mural-leaders.dc.html` is the home page, `Project-futave.dc.html` the project-page template). Layout, colours, type sizes and words are literal in those files. Their `/_blob/...` image URLs do not resolve outside the canvas; each phase names the real file. Image folders: FUTAVE = `~/dev/futave-apps/apps/mobile/store-assets/social/2026-10-duo-launch`, MATCH = `~/dev/futave-apps/artifacts/store-screenshots/2026-12-06/captures/web-match-19722724-340w@4x.png` (1388 x 12788), THERA = `~/dev/therabasics/store-upload-2.0.0-nov23/captures`, PARE = `~/dev/pare/docs/images`.
Shipping: one branch (`claude/hopeful-cerf-dfc4ae`), one pull request into `main`, one commit per phase, not merged. Every merge to `main` deploys to Cloudflare Pages, so nothing merges until Ian has reviewed the whole thing. The plan files travel in the phase 1 commit. Every commit stages files by path, never `git add -A`. Fable 5.2 reached its limit before the build, so Opus 5.5 builds every "strongest" phase (Ian, 2026-12-09). Tuning list: the "Tuning list" section at the end of this file.

## Phases at a glance

| # | What people get | Depends on | Alongside | Model |
| --- | --- | --- | --- | --- |
| 1 | The new look and the home page | nothing | none | strongest (Opus 5.5; Fable 5.2 is at its limit) |
| 2 | A page each for FutAve, TheraBasics and Pare | 1 | none | strongest (Opus 5.5; Fable 5.2 is at its limit) |
| 3 | A résumé to download, and About, Writing and the 404 in the new look | 1 | none | middle (Sonnet 5.5) |
| 4 | Fixes from looking at the real pages, and the finish gate | 1, 2, 3 | none | strongest (Opus 5.5; Fable 5.2 is at its limit) |

## Phase 1: tokens, shell and the home page

- Changes:
  - Every colour, font and width token in `global.css` is replaced with the artboard's: teal `#0f4a55`, teal ink `#0e3a43`, blush `#f2ddd3`, plaster `#fbf3ee`, brass `#e2b85a`, black `#0b0b0b`, rule on teal `#5d8a92`, soft text on teal `#d9c9c0`, Fraunces for display, Figtree for body, 1440 max width, gutter `clamp(20px, 5.5vw, 80px)`. The pill button, the text link and the section heading are global classes built on the tokens.
  - A new header (name, Record, How I lead, What I build, LinkedIn, Book a call) and a new shared close (brass panel, three buttons, footer with socials and "This site was planned with Pare").
  - The home page is rebuilt section for section from `Mural-leaders.dc.html`: hero, record table, How I lead, founder years, What I build (three equal features, two small entries), Outside work, close.
  - The record, the three things, the outside-work rows and every link move into `src/data/site.js`. `src/data/caseStudies.js` is reshaped: five products, each with the fields the home page needs.
  - Images for the home page are cut and stored in `src/assets`.
  - `/projects` forwards to `/#build` and `/contact` to `/#contact`, so no address the old site had goes dead in this commit.
- Files:
  - `src/styles/global.css` changed: new tokens, base styles, `.wrap`, `.btn` variants, `.display`, focus ring in brass. The old token names (`--paper`, `--ink`, `--accent`, `--font-head`, `--line` and the rest) stay as aliases of the new values so the four old pages still render; phase 3 removes them.
  - `.gitignore` changed: adds `.taste-skill/`, an untracked folder that holds a Chrome profile.
  - `astro.config.mjs` changed: `redirects: { '/projects': '/#build', '/contact': '/#contact' }`.
  - `src/layouts/BaseLayout.astro` changed: Fraunces (opsz, 400, roman and italic) and Figtree (400, 500, 600) from Google Fonts; `theme-color` `#0f4a55`; description from the new copy.
  - `src/data/site.js` changed: `LINKS` (call, email as `mailto:`, résumé path `/ian-dunn-resume.pdf`, LinkedIn), `NAV_ITEMS`, `SOCIALS` cut to the artboard's four in its order (LinkedIn, GitHub, Threads, Instagram) with the email entry deleted so the address is nowhere but `LINKS.email`, `RECORD`, `RECORD_BEFORE`, `PRINCIPLES`, `OUTSIDE_WORK`. `FOOTER_COLUMNS` deleted.
  - `src/data/caseStudies.js` changed: `CASE_STUDIES` with `id`, `name`, `status`, `summary`, `href`, `shot`, `shotAlt`, `shotBg`, `featured`. Old fields (`num`, `mark`, `tease`, `caption`, `STATUS`) deleted.
  - `src/components/SiteNav.astro` rewritten. Props: `current?: 'build'`. Section links are `/#record`, `/#lead`, `/#build`; Book a call goes to `#contact` on the same page.
  - `src/components/SiteClose.astro` new: the brass close and footer. `src/components/SiteFooter.astro` deleted.
  - `src/components/ArchPortrait.astro` new: an image in an arch frame (width, height, radius, object position as props).
  - `src/components/RecordTable.astro`, `src/components/ProjectFeature.astro` new.
  - `src/pages/index.astro` rewritten.
  - `src/assets/portraits/` new: `glasses.jpg`, `seated.jpg`, `standing.jpg` copied from `public/photos/glasses-portrait.jpg`, `pinterest-seated-full.jpg`, `pinterest-standing.jpg`. `src/assets/home/` new: `futave-duo.webp` (FUTAVE `light/01.png` and `light/02.png` joined, cut to the first Duo), `therabasics-today.webp` (THERA `ipad-01-today.png`), `pare-preview.webp` (PARE `preview-what-changes.png`). `src/assets/screens/*` deleted once nothing imports them.
  - `scripts/prepare-images.mjs` new: the sharp script that joins, crops and resizes the sources, so a crop can be redone.
  - `docs/pare/teal-redesign/*` new: the run folder.
- Relies on:
  - Astro optimises images imported from `src/assets` (`src/data/caseStudies.js:12-15` does this today).
  - `sharp` is installed as Astro's dependency (`node_modules/sharp`).
  - Pages compose `BaseLayout` + nav + content + footer (`src/pages/about.astro:20-25,125`).
  - `APP_LINKS` and `SOCIALS` hold the store and social URLs (`src/data/site.js:8-35`); the calendar URL is at `src/data/site.js:61`.
  - `public/3gforfree-site.png` is 150 x 139 px (`src/pages/about.astro:72-77`).
  - Old pages that still import deleted components break the build, so phase 1 also gives `about.astro`, `writing.astro`, `writing/[slug].astro`, `404.astro` the new nav and close with their old inner markup left alone, and deletes `projects/index.astro` and `contact.astro` in favour of the redirects above (phase 2 adds the project pages).
  - Astro 5.18.1 writes a meta-refresh page for a redirect to `/#build` in a static build (`node_modules/astro/dist/core/build/generate.js:389-402`).
- Tests: none exist in this repo. The gate is `npm run build`.
- Done when:
  - `npm run build` passes.
  - At 1440 wide the home page matches the artboard section for section: same order, same words (with the three record rows and the hero sentence in "Wording"), same colours.
  - At 1024, 768 and 390 wide nothing scrolls sideways except the record table inside its own scroller at 768 and 390. At 390 the buttons inside sections are full width; the header's Book a call keeps its own size beside the name.
  - Every home link lands: section anchors, LinkedIn, Book a call, `mailto:`, socials, centerref.com.
  - A capture of the home page at 1440 and 390 has been sent to Ian.
- Builds to: `mockups/Mural-leaders.dc.html`.
- Model: strongest. It sets the look every later phase inherits.
- Start prompt: "Build phase 1 of docs/pare/teal-redesign/plan.md"

## Phase 2: the three project pages

- Changes:
  - One template draws `/projects/futave`, `/projects/therabasics` and `/projects/pare`: hero with cover, Why it exists (three columns), the product on screen (three blocks, the third being one notable recent piece of work), How it's built (text and table), Why it's here with links to the other two, the shared close.
  - FutAve is exactly the artboard. TheraBasics and Pare use the words in "Wording".
  - The product section's ground is per product: black `#0b0b0b` for FutAve only, plaster for TheraBasics and Pare, whose screens are light.
  - The three home features link to these pages. The small entries do not: Center Ref goes to centerref.com and Stonefold is plain text, unlike the mock-up, which links both.
  - The essay's two links to `/projects#futave` and `/projects#therabasics` point at the new pages. No words change.
- Files:
  - `src/data/caseStudies.js` changed: the three featured entries gain `page`: `kicker`, `tagline`, `actions`, `stores`, `cover`, `coverAlt`, `coverBg`, `why` (problem, tradeoff, different, optional link), `stage` (`'black'` or `'plaster'`), `blocks` (three of: heading, paragraphs, image, alt, frame `'phone' | 'card' | 'bare'`, optional list), `built` (paragraphs and rows), `teaser`.
  - `src/components/ProjectPage.astro` new: the template.
  - `src/pages/projects/[id].astro` new: `getStaticPaths` over entries that have `page`.
  - `src/components/StoreBadges.astro` changed: default height 52, hover lift as on the artboard.
  - `src/content/writing/build-it-to-run-without-you.md` changed: two link targets.
  - `src/assets/futave/` new: `cover.webp` (FUTAVE `light/01.png` to `03.png` joined, cut to the first two Duos at 2400 : 1030), `match.webp` (top 2520 px of MATCH), `talking-points.webp` (2590 to 4130 px of it), `lineup.webp` (FUTAVE `dark/03.png` and `04.png` joined, cut to the Lineup Builder Duo). `src/assets/therabasics/` new: `cover.webp` (THERA `iphone-01-today.png`, `iphone-05-journal.png` and `iphone-12-report.png` side by side on plaster, corners rounded), `check-in.webp` (`iphone-02-check-in.png`), `from-therapist.webp` (`iphone-08-therapist.png`), `plant.webp` (`iphone-16-plant.png`). `src/assets/pare/` new: `cover.webp` (the tops of PARE `look-decision.png` and `preview-what-changes.png` side by side on `#faf9f7`), `decisions.webp` (the question cards of `decision-page.png`), `go-ahead.webp` (`preview-go-ahead.png`), `today.webp` (the Today panel of `decision-page.png`).
  - `scripts/prepare-images.mjs` changed: the new crops.
- Relies on:
  - Phase 1's redirect leaves `dist/projects/index.html` as a forwarding page beside the three new folders.
  - The iPhone captures have square black corners outside the rounded screen; the phone frame's own radius hides them.
  - FutAve's Why it exists words match `src/data/caseStudies.js:33-38` except the artboard drops "all 380 matches" and the dash.
- Tests: none. `npm run build`.
- Done when:
  - `npm run build` passes and `dist/projects/` holds `futave`, `therabasics`, `pare` and a forwarding `index.html`.
  - `/projects/futave` at 1440 matches `Project-futave.dc.html` section for section and word for word.
  - TheraBasics and Pare pages show exactly the words in "Wording", every image has alt text, and no image has a caption.
  - All three hold at 1024, 768 and 390 with no sideways scroll.
- Builds to: `mockups/Project-futave.dc.html`.
- Model: strongest. Two of the three pages have no picture to copy.
- Start prompt: "Build phase 2 of docs/pare/teal-redesign/plan.md"

## Phase 3: résumé, About, Writing, 404, docs

- Changes:
  - `public/ian-dunn-resume.pdf` exists: Ian's résumé with his wording and order, set in Fraunces and Figtree in teal ink on white, two letter pages. Header: name, "Engineering Leader", "Los Angeles, California", `linkedin.com/in/iancdunn`, `iandunn.net`. No phone, no email. Spotify reads "Jul 2023 - 2024".
  - `/about`, `/writing`, the essay page and the 404 are restyled, with no artboard, to these rules: a teal header band holding the page's old eyebrow as a brass label line (Figtree 15px, weight 500), a Fraunces title and the intro in soft text; the body on plaster in teal ink; the shared close. Every old mono label (eyebrows, bylines, dates) becomes Figtree 15px weight 500 in teal ink. The terracotta period is dropped: titles end in plain text. Body links are teal ink, underlined. The essay keeps a readable measure (about 68 characters). The 3gforfree screenshot loses its caption; its alt text stays. The old token aliases are removed from `global.css`.
  - `/writing` becomes a plain list of posts. The four category cards go, since three have no posts.
  - `CLAUDE.md` (architecture and design sections), `.impeccable.md` and `README.md` describe the new direction.
- Files:
  - `resume/resume.html` new: the source. `scripts/build-resume.mjs` new: prints it with headless Chrome (`--headless --print-to-pdf --no-pdf-header-footer --virtual-time-budget=10000`, so the web fonts load first). `package.json` changed: script `resume`.
  - `public/ian-dunn-resume.pdf` new.
  - `src/components/PageHeader.astro` rewritten for the teal band. `src/components/Plate.astro`, `CaseStudyRow.astro`, `SocialIcon.astro` deleted if nothing imports them.
  - `src/pages/about.astro`, `src/pages/writing.astro`, `src/pages/writing/[slug].astro`, `src/pages/404.astro` changed.
  - `CLAUDE.md`, `.impeccable.md`, `README.md` changed.
- Relies on:
  - Google Chrome is installed at `/Applications/Google Chrome.app` on the machine that runs `npm run resume`. The Cloudflare build never runs it; the PDF is committed.
  - Posts come from the `writing` collection (`src/content.config.ts:8-16`) and render through `src/pages/writing/[slug].astro:9-15`.
  - The source résumé is `~/Downloads/Ian Dunn Resume.pdf`; its phone number is never copied into the repo.
- Tests: none. `npm run build`.
- Done when:
  - `pdftotext public/ian-dunn-resume.pdf -` shows no digits in a phone pattern and no `@`, and neither does `resume/resume.html`; `pdfinfo` shows two pages.
  - All three Download résumé buttons open the PDF.
  - `/about`, `/writing`, the essay and an unknown address follow the rules above at 1440 and 390, with no mono type and no terracotta left in `dist/`. Captures of the four go to Ian with the pull request.
- Model: middle. The look is set and the résumé is transcription.
- Start prompt: "Build phase 3 of docs/pare/teal-redesign/plan.md"

## Phase 4: tuning and the finish gate

- Changes: works through the tuning list below and whatever Ian said about the captures. Runs the `design-taste-frontend` finish gate once per page on `dist/index.html`, `dist/projects/futave/index.html`, `dist/projects/therabasics/index.html` and `dist/projects/pare/index.html`, each started fresh: `node ~/.agents/skills/design-taste-frontend/scripts/gate.mjs --start <page> --root dist --kind service --category "engineering manager" --primary "Book a call" --new`, then `gate.mjs` with no arguments. The saved state in `.taste-skill/` is from the old site and is not reused. Fixes what the gate finds, short of changing the approved look or words. FAILs that only ask for the skill's own kit (`hero-enter`, `moment-none`, `kit-edited`) and FAILs against approved words are reported, not fixed. Opens the pull request with what matches, what changed and why, and what Ian still owes. Closes the run in `brief.md`.
- Files: whatever the list names; `docs/pare/teal-redesign/brief.md` gains its Outcome and the removable run files go.
- Relies on: phases 1 to 3 built.
- Tests: none. `npm run build`.
- Done when:
  - Every page checked at 1440, 1024, 768 and 390: no sideways scroll, no clipped text, buttons reachable.
  - Every link on every page returns a page; every image has alt text; no `figcaption` in `dist/`.
  - The finish gate's result is written into the pull request, including anything it could not check.
  - The pull request is open against `main` and not merged.
- Model: strongest. It is judgment against the artboards.
- Start prompt: "Build phase 4 of docs/pare/teal-redesign/plan.md"

## Wording

Home and FutAve: every word is in the two mock-up files. Only these differ from them.

| Where | Words |
| --- | --- |
| Home, hero paragraph (changed: Spotify added) | That belief is how I manage. I lead an engineering team at Pinterest, and before that I managed teams at Spotify, Netflix and NBCUniversal. I still build products of my own. |
| Home, record, Pinterest | Senior manager, solutions engineering · An engineering team in the ad sales org, with no PM, building tools for account teams. · 2024 to now |
| Home, record, Spotify | Engineering manager · Eight full stack engineers in the Music mission, building the merchandise surfaces in the Spotify app, grown from six. · 2023 to 2024 |
| Home, record, NBCUniversal (as designed) | Tech lead, then senior director of engineering · The iOS, Android, Connected TV, Web and Identity teams for NBC's streaming platform. · 2016 to 2021 |
| FutAve, "See its accuracy on futave.com" opens | https://futave.com/wave-accuracy |
| Project pages, "More of what I build", FutAve | A soccer app that picks the one match worth watching tonight. |
| TheraBasics, kicker | Therapy companion · live on iOS, Android and web |
| TheraBasics, tagline | A painted journal for your days and your cycle. |
| TheraBasics, buttons | Visit therabasics.com (https://therabasics.com), App Store badge, Google Play badge (both from `APP_LINKS`) |
| TheraBasics, alt text | Cover: Three TheraBasics screens side by side: the day's plan, a journal page on a painted cover, and a cycle report. · Block 1: The TheraBasics evening check-in: How are you feeling, with five weather answers from great to rough. · Block 2: The TheraBasics home screen showing two practices from the therapist above today's rituals. · Block 3: Plant your day in TheraBasics: today's three tasks, with stickers to tap along the bottom. |
| TheraBasics, the problem | Therapy is fifty minutes a week. The work happens in the days between, where the therapist can't see it and most tools add to their workload. |
| TheraBasics, the tradeoff | Built for the therapist's workflow, not for daily-active charts. A client's thirty-second check-in becomes one paragraph, ready before the session starts. |
| TheraBasics, what's different | I built it with Raven Barrow, PsyD, MA, my wife and a practicing psychologist. When product instinct and clinical reality disagreed, clinical reality won. |
| TheraBasics, block 1 | A check-in that takes thirty seconds / The evening check-in asks one question, how are you feeling, and the answers are weather: great, good, okay, low or rough. One tap is a whole check-in, and every step after it can be skipped. |
| TheraBasics, block 2 | The therapist is in the loop / A therapist can assign a practice with a note, and it shows up on the client's home screen. What the client chooses to share comes back as a short summary to read before the session. Everything else stays private. |
| TheraBasics, block 3 | Version 2.0 is a painted journal / Version 2.0 rebuilt the app around a painted journal. You plan the day by tapping stickers that land at their usual time, write on a cover you choose, and see where you are in your cycle as a resting, growing, blooming or slowing time. / Each of those features was planned with Pare. |
| TheraBasics, how it's built | The mobile app and the web app live in one repository and share their types and constants. / The web app is both the therapist dashboard and the API. The mobile app talks only to that API. |
| TheraBasics, table | Mobile apps: Expo and React Native · Dashboard and API: Next.js 15, App Router · Database: PostgreSQL with Drizzle · Sign-in: Amazon Cognito · Subscriptions: RevenueCat · Monitoring: Sentry · Repository: Turborepo and pnpm |
| Pare, kicker | Planning process for coding agents · open source, public beta |
| Pare, tagline | Design before you build, without the paperwork. |
| Pare, buttons | View on GitHub (https://github.com/curtgadget/pare), Read the guide (https://github.com/curtgadget/pare/blob/main/docs/guide.md) |
| Pare, alt text | Cover: Two Pare pages side by side: a decision about a look with three directions shown as pictures, and a preview of what a build will change. · Block 1: Two questions on a Pare decision page, each with a recommended answer already selected. · Block 2: The end of a Pare preview page: one question left by the reviewers, and the Go ahead and build button. · Block 3: The Today panel of a Pare decision page: five steps, with three numbered problems under the steps they belong to. |
| Pare, the problem | A coding agent will start building from one sentence. The process I used before to slow it down cost me hours of my own attention on every feature. |
| Pare, the tradeoff | Pare removes its plan once the work is built and keeps only a short record of what was decided. If you want a lasting spec, it is the wrong tool. |
| Pare, what's different | Every decision is on one page inside the chat, with a recommended answer already selected, and one button sends them all. Before anything is built you see today beside after. |
| Pare, block 1 | One page of decisions / The agent first shows how that part of the product works today, each problem numbered with its evidence. Then every question that needs me is on one page, with its recommended answer selected and the reason beside it. / List: Look, Decide, Plan, Check, Preview, Build |
| Pare, block 2 | Then fresh eyes read the plan / It writes a short plan in phases. Reviewers who have not seen the conversation check it against the code, once. Clear fixes are made, and only real judgment calls come back to me before the go-ahead. |
| Pare, block 3 | The newest part is a checked picture of today / Since version 0.11 the first picture is a record the page builder draws and checks. Each numbered problem sits under its step, and the builder refuses a decision page that leaves one unanswered. / This site was planned with Pare. So were TheraBasics 2.0 and FutAve's Lineup Builder. |
| Pare, how it's built | Pare is a plugin made of plain files: a skill for each stage, three reviewers, and one set of house rules they all read. / It installs into Claude Code, ChatGPT and Codex, OpenCode and Antigravity. Nearly all of its runs so far have been in the Claude desktop app. |
| Pare, table | Stages: Eight skills, written in Markdown · Reviewers: Three subagents that have not seen the conversation · Pages: One HTML template, filled by a Python script · Dependencies: Python 3 standard library only · License: MIT |
| About, Writing, 404 | Their existing words, unchanged. The 3gforfree caption is removed. |

## Risks we accepted

- TheraBasics and Pare pages have no approved picture. They follow the FutAve template and Ian sees them first in the pull request.
- The product section is plaster, not black, on those two pages. That is a look choice the artboard does not make.
- The TheraBasics stack table follows its `package.json` files, which disagree with its README. Ian confirms it.
- The résumé's Spotify line says "Jul 2023 - 2024" until Ian supplies the month.
- The home artboard's Pare line says "released December 2026"; Pare's changelog dates its public beta 29 November 2026. Built as approved and listed for Ian in the pull request.
- All four phases are built in the session that planned them, not in fresh ones, because the task hands this session the whole run.

## Tuning list

(empty)
