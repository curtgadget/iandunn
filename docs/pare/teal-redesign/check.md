# Check: teal-redesign

Two fresh reviewers read the plan once, in parallel, on Fable 5.2: `pare:code-truth` and `pare:build-ready`. Neither saw the conversation. Both said: ready after fixes. They checked that the plan can be built, not that the result will be liked.

## Fixed

1. Three links had no address. Wording now gives the FutAve accuracy page, the Pare repository and the Pare guide. All three were opened and return a page.
2. The TheraBasics and Pare covers named no source, and their eight images had no alt text. Phase 2 names each source file and Wording carries the alt text.
3. `SOCIALS` would have kept a printed email address and five links in the old order. Phase 1 cuts it to the artboard's four and removes the email entry.
4. `.taste-skill/` is untracked, holds a Chrome profile and could be swept into a commit. Phase 1 adds it to `.gitignore` and every commit stages by path.
5. The finish gate could not be run as worded. Phase 4 gives the command, the four pages, and says which FAILs are reported and not fixed.
6. Phase 1's commit left `/projects` and `/contact` dead and four pages styled by tokens it removed. The redirects move to phase 1 and the old token names stay as aliases until phase 3.
7. Phase 2 told the builder to link Center Ref and Stonefold to project pages, against the brief. Reworded.
8. Phase 3 restyled four pages with no picture and a check any layout would pass. It now states the rules, and captures of the four go to Ian.
9. The record table scrolls inside its own scroller at 768 as well as 390. The check says so.
10. Smaller: the header's Book a call is not full width at 390; the phone and email check covers `resume/resume.html` too; Chrome waits for the web fonts before printing; two line references corrected.

## Your call

1. The rebuilt résumé names Gorilla Logic, as Ian's own résumé does, while the site's table does not. Pick: keep the résumé as written. It is the document an employer checks against records.

## Not doing

Nothing was turned away.

## Could not check, and what was done about it

- Image sizes behind the crops: measured here (match capture 1388 x 12788, 3gforfree 150 x 139).
- `pdftotext` and `pdfinfo`: installed, used in this run.
- "Raven Barrow, PsyD, MA": the wording TheraBasics' own release notes require (`docs/release/2.0.0.md`).
- FutAve's stack table against its code: not checked. It is approved artboard copy.
