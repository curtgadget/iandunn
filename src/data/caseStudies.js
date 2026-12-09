// caseStudies.js — the shared product model.
// One entry per product. The home page's "What I build" section renders the
// three `featured` entries as equal features and the rest as small entries.
// Copy edits happen here, once.
//
// Images live in src/assets so Astro can resize them and serve WebP. They are
// cut from their sources by scripts/prepare-images.mjs.
import futaveDuo from '../assets/home/futave-duo.webp';
import therabasicsToday from '../assets/home/therabasics-today.webp';
import parePreview from '../assets/home/pare-preview.webp';

export const CASE_STUDIES = [
  {
    id: 'futave',
    name: 'FutAve',
    featured: true,
    status: 'Live · iOS, Android and web',
    summary:
      'A soccer app that picks the one match worth watching tonight and makes the case for it. It starts with the recommendation and attaches the scores.',
    href: '/projects/futave',
    shot: futaveDuo,
    shotAlt: 'FutAve open on an iPhone Duo: live scores on one page, the match in progress on the other',
    shotBg: '#f6dccd',
    shotPosition: '50% 50%',
  },
  {
    id: 'therabasics',
    name: 'TheraBasics',
    featured: true,
    status: 'Live, version 2.0 · iOS, Android and web',
    summary:
      "A therapy companion for the work between sessions, built with a practicing psychologist. A client's short check-in becomes one paragraph the therapist reads before the session.",
    href: '/projects/therabasics',
    shot: therabasicsToday,
    shotAlt: "The TheraBasics Today screen on iPad: the day's plan beside an exercise from the therapist",
    shotBg: '#fbf3ee',
    shotPosition: '0 0',
  },
  {
    id: 'pare',
    name: 'Pare',
    featured: true,
    status: 'Open source · released December 2026',
    summary:
      "A planning process for coding agents. One page of decisions, one review by reviewers who haven't seen the conversation, and a preview before anything is built.",
    href: '/projects/pare',
    shot: parePreview,
    shotAlt: 'A Pare preview page: what changes, today beside after, and the build in three phases',
    shotBg: '#faf9f7',
    shotPosition: '0 0',
  },
  {
    id: 'center-ref',
    name: 'Center Ref',
    featured: false,
    mark: 'centerref',
    summary: 'A match clock for soccer referees, made to be read in a glance at the wrist.',
    status: 'Public beta · Apple Watch and iPhone',
    href: 'https://centerref.com',
  },
  {
    id: 'stonefold',
    name: 'Stonefold',
    featured: false,
    mark: 'stonefold',
    summary: 'A multiplication game for iPad, sketched for my three kids.',
    status: 'Prototype · nothing to show yet',
    href: null,
  },
];
