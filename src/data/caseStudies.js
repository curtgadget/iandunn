// caseStudies.js — the shared product model.
// One entry per product. The home page's "What I build" section renders the
// three `featured` entries as equal features and the rest as small entries.
// Copy edits happen here, once.
//
// The three featured entries also carry `page`: everything their project page
// at /projects/<id> shows, drawn by src/components/ProjectPage.astro. In page
// paragraphs, [text](href) becomes a link.
//
// Images live in src/assets so Astro can resize them and serve WebP. They are
// cut from their sources by scripts/prepare-images.mjs.
import { APP_LINKS } from './site.js';
import futaveDuo from '../assets/home/futave-duo.webp';
import therabasicsToday from '../assets/home/therabasics-today.webp';
import parePreview from '../assets/home/pare-preview.webp';
import futaveCover from '../assets/futave/cover.webp';
import futaveMatch from '../assets/futave/match.webp';
import futaveTalkingPoints from '../assets/futave/talking-points.webp';
import futaveLineup from '../assets/futave/lineup.webp';
import therabasicsCover from '../assets/therabasics/cover.webp';
import therabasicsCheckIn from '../assets/therabasics/check-in.webp';
import therabasicsTherapist from '../assets/therabasics/from-therapist.webp';
import therabasicsPlant from '../assets/therabasics/plant.webp';
import pareCover from '../assets/pare/cover.webp';
import pareDecisions from '../assets/pare/decisions.webp';
import pareGoAhead from '../assets/pare/go-ahead.webp';
import pareToday from '../assets/pare/today.webp';

/** @type {import('./types').CaseStudy[]} */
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
    page: {
      kicker: 'Soccer app · live on iOS, Android and web',
      tagline: "What's worth watching tonight, and why.",
      actions: [{ label: 'Visit futave.com', href: 'https://futave.com' }],
      stores: APP_LINKS.futave,
      cover: futaveCover,
      coverAlt:
        'FutAve open on two iPhone Duos: live scores beside a match in progress, and the tactics board with the halfway line on the fold',
      coverBg: '#f6dccd',
      why: {
        problem:
          'There are hundreds of soccer matches every week, and every app lists them the same way. None of them tells you which one is worth your evening.',
        tradeoff:
          "FutAve makes a call on every match before kickoff, which means it's sometimes wrong. So after full time, every match page answers one question: did it deliver?",
        different:
          'It leads with a recommendation, from "Don\'t miss this one" to "One for the fans", and makes the case in plain words: what\'s at stake, who\'s in form, who to watch. Live scores, lineups and tables are all there too. They just aren\'t the headline.',
      },
      stage: 'black',
      blocks: [
        {
          heading: 'How it makes the call',
          paragraphs: [
            "Before kickoff, FutAve rates every match on what it promises: the table, form, the history between the two teams, rivalry and what's at stake. That rating becomes one of four recommendations.",
          ],
          list: ["Don't miss this one", 'Worth your time', "If you're free", 'One for the fans'],
          image: futaveMatch,
          imageAlt: 'A FutAve match page: Hibernian against Rangers, 8 PM, with the case for watching it',
          frame: 'phone',
        },
        {
          heading: 'Then it explains itself',
          paragraphs: [
            'Each match gets written context: why it matters, the storylines, and the players to watch. The rating and its breakdown stay on the match page for anyone who wants the detail.',
          ],
          image: futaveTalkingPoints,
          imageAlt: "FutAve's talking points for Hibernian against Rangers",
          frame: 'card',
        },
        {
          heading: 'Built for the iPhone Duo',
          paragraphs: [
            'Open the phone and the match you tap lands on the other page, beside the scores. The tactics board puts the halfway line on the fold, and the Lineup Builder gives your XI a page of its own.',
            'These layouts were ready the week the device went on sale. The lineup work was planned with [Pare](/projects/pare).',
          ],
          image: futaveLineup,
          imageAlt: "FutAve's Lineup Builder on an iPhone Duo: Barcelona's starting XI on one page, the squad on the other",
          frame: 'bare',
        },
      ],
      built: {
        paragraphs: [
          'The web app and the mobile apps live in one repository. They share the API client, the business logic and the design tokens.',
          'The API is a separate service.',
        ],
        rows: [
          ['Web app', 'Next.js 15, App Router'],
          ['Mobile apps', 'Expo and React Native'],
          ['API and content', 'Payload CMS'],
          ['Data fetching', 'TanStack Query'],
          ['Sign-in', 'Clerk'],
          ['Monitoring', 'Sentry and Plausible'],
          ['Repository', 'Turborepo and pnpm'],
        ],
      },
      teaser: 'A soccer app that picks the one match worth watching tonight.',
    },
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
    page: {
      kicker: 'Therapy companion · live on iOS, Android and web',
      tagline: 'A painted journal for your days and your cycle.',
      actions: [{ label: 'Visit therabasics.com', href: 'https://therabasics.com' }],
      stores: APP_LINKS.therabasics,
      cover: therabasicsCover,
      coverAlt:
        "Three TheraBasics screens side by side: the day's plan, a journal page on a painted cover, and a cycle report.",
      coverBg: '#fbf3ee',
      why: {
        problem:
          "Therapy is fifty minutes a week. The work happens in the days between, where the therapist can't see it and most tools add to their workload.",
        tradeoff:
          "Built for the therapist's workflow, not for daily-active charts. A client's thirty-second check-in becomes one paragraph, ready before the session starts.",
        different:
          'I built it with Raven Barrow, PsyD, MA, my wife and a practicing psychologist. When product instinct and clinical reality disagreed, clinical reality won.',
      },
      stage: 'plaster',
      blocks: [
        {
          heading: 'A check-in that takes thirty seconds',
          paragraphs: [
            'The evening check-in asks one question, how are you feeling, and the answers are weather: great, good, okay, low or rough. One tap is a whole check-in, and every step after it can be skipped.',
          ],
          image: therabasicsCheckIn,
          imageAlt: 'The TheraBasics evening check-in: How are you feeling, with five weather answers from great to rough.',
          frame: 'phone',
        },
        {
          heading: 'The therapist is in the loop',
          paragraphs: [
            "A therapist can assign a practice with a note, and it shows up on the client's home screen. What the client chooses to share comes back as a short summary to read before the session. Everything else stays private.",
          ],
          image: therabasicsTherapist,
          imageAlt: "The TheraBasics home screen showing two practices from the therapist above today's rituals.",
          frame: 'phone',
        },
        {
          heading: 'Version 2.0 is a painted journal',
          paragraphs: [
            'Version 2.0 rebuilt the app around a painted journal. You plan the day by tapping stickers that land at their usual time, write on a cover you choose, and see where you are in your cycle as a resting, growing, blooming or slowing time.',
            'Each of those features was planned with [Pare](/projects/pare).',
          ],
          image: therabasicsPlant,
          imageAlt: "Plant your day in TheraBasics: today's three tasks, with stickers to tap along the bottom.",
          frame: 'phone',
        },
      ],
      built: {
        paragraphs: [
          'The mobile app and the web app live in one repository and share their types and constants.',
          'The web app is both the therapist dashboard and the API. The mobile app talks only to that API.',
        ],
        rows: [
          ['Mobile apps', 'Expo and React Native'],
          ['Dashboard and API', 'Next.js 15, App Router'],
          ['Database', 'PostgreSQL with Drizzle'],
          ['Sign-in', 'Amazon Cognito'],
          ['Subscriptions', 'RevenueCat'],
          ['Monitoring', 'Sentry'],
          ['Repository', 'Turborepo and pnpm'],
        ],
      },
      teaser: 'A therapy companion built with a practicing psychologist.',
    },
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
    page: {
      kicker: 'Planning process for coding agents · open source, public beta',
      tagline: 'Design before you build, without the paperwork.',
      actions: [
        { label: 'View on GitHub', href: 'https://github.com/curtgadget/pare' },
        { label: 'Read the guide', href: 'https://github.com/curtgadget/pare/blob/main/docs/guide.md' },
      ],
      cover: pareCover,
      coverAlt:
        'Two Pare pages side by side: a decision about a look with three directions shown as pictures, and a preview of what a build will change.',
      coverBg: '#faf9f7',
      why: {
        problem:
          'A coding agent will start building from one sentence. The process I used before to slow it down cost me hours of my own attention on every feature.',
        tradeoff:
          'Pare removes its plan once the work is built and keeps only a short record of what was decided. If you want a lasting spec, it is the wrong tool.',
        different:
          'Every decision is on one page inside the chat, with a recommended answer already selected, and one button sends them all. Before anything is built you see today beside after.',
      },
      stage: 'plaster',
      blocks: [
        {
          heading: 'One page of decisions',
          paragraphs: [
            'The agent first shows how that part of the product works today, each problem numbered with its evidence. Then every question that needs me is on one page, with its recommended answer selected and the reason beside it.',
          ],
          list: ['Look', 'Decide', 'Plan', 'Check', 'Preview', 'Build'],
          image: pareDecisions,
          imageAlt: 'Two questions on a Pare decision page, each with a recommended answer already selected.',
          frame: 'card',
        },
        {
          heading: 'Then fresh eyes read the plan',
          paragraphs: [
            'It writes a short plan in phases. Reviewers who have not seen the conversation check it against the code, once. Clear fixes are made, and only real judgment calls come back to me before the go-ahead.',
          ],
          image: pareGoAhead,
          imageAlt: 'The end of a Pare preview page: one question left by the reviewers, and the Go ahead and build button.',
          frame: 'card',
        },
        {
          heading: 'The newest part is a checked picture of today',
          paragraphs: [
            'Since version 0.11 the first picture is a record the page builder draws and checks. Each numbered problem sits under its step, and the builder refuses a decision page that leaves one unanswered.',
            "This site was planned with Pare. So were TheraBasics 2.0 and FutAve's Lineup Builder.",
          ],
          image: pareToday,
          imageAlt: 'The Today panel of a Pare decision page: five steps, with three numbered problems under the steps they belong to.',
          frame: 'card',
        },
      ],
      built: {
        paragraphs: [
          'Pare is a plugin made of plain files: a skill for each stage, three reviewers, and one set of house rules they all read.',
          'It installs into Claude Code, ChatGPT and Codex, OpenCode and Antigravity. Nearly all of its runs so far have been in the Claude desktop app.',
        ],
        rows: [
          ['Stages', 'Eight skills, written in Markdown'],
          ['Reviewers', 'Three subagents that have not seen the conversation'],
          ['Pages', 'One HTML template, filled by a Python script'],
          ['Dependencies', 'Python 3 standard library only'],
          ['License', 'MIT'],
        ],
      },
      teaser: 'A planning process for coding agents.',
    },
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
