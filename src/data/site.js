// site.js — shared site data.
// One source for every link, the career record and the short lists on the
// home page, so the header, the close and the pages never drift.

// The email address is only ever a mailto: link. Never print it on a page.
export const LINKS = {
  call: 'https://calendar.app.google/aEmvi9bEvT1sPwnS8',
  email: 'mailto:iandunn@iandunn.net',
  resume: '/ian-dunn-resume.pdf',
  linkedin: 'https://www.linkedin.com/in/iancdunn',
  essay: '/writing/build-it-to-run-without-you/',
  story: '/about',
};

// App store links for the shipped mobile apps. Render them with the
// official badges via <StoreBadges>.
export const APP_LINKS = {
  futave: {
    ios: 'https://apps.apple.com/us/app/futave-what-to-watch/id6758036629',
    android: 'https://play.google.com/store/apps/details?id=com.futave.app',
  },
  therabasics: {
    ios: 'https://apps.apple.com/us/app/therabasics/id6769590163',
    android: 'https://play.google.com/store/apps/details?id=com.therabasics.app',
  },
};

// Header links. `key` marks the item a page can show as current.
export const NAV_ITEMS = [
  { label: 'Record', href: '/#record' },
  { label: 'How I lead', href: '/#lead' },
  { label: 'What I build', href: '/#build', key: 'build' },
  { label: 'LinkedIn', href: LINKS.linkedin },
];

// Footer, in the artboard's order.
export const SOCIALS = [
  { label: 'LinkedIn', url: LINKS.linkedin },
  { label: 'GitHub', url: 'https://github.com/curtgadget' },
  { label: 'Threads', url: 'https://www.threads.com/@curtgadget' },
  { label: 'Instagram', url: 'https://www.instagram.com/curtgadget' },
];

// "Where I've led teams". Dates follow Ian's résumé; the NBCUniversal row
// covers the tech-lead years before the senior director role (Ian's call,
// 9 December 2026: show the progression without naming the consultancy).
export const RECORD = [
  {
    company: 'Pinterest',
    role: 'Senior manager, solutions engineering',
    team: 'An engineering team in the ad sales org, with no PM, building tools for account teams.',
    years: '2024 to now',
  },
  {
    company: 'Spotify',
    role: 'Engineering manager',
    team: 'Eight full stack engineers in the Music mission, building the merchandise surfaces in the Spotify app, grown from six.',
    years: '2023 to 2024',
  },
  {
    company: 'Netflix',
    role: 'Engineering manager',
    team: 'Ten full stack and data engineers supporting the Netflix Studio, grown from six.',
    years: '2021 to 2023',
  },
  {
    company: 'NBCUniversal',
    role: 'Tech lead, then senior director of engineering',
    team: "The iOS, Android, Connected TV, Web and Identity teams for NBC's streaming platform.",
    years: '2016 to 2021',
  },
];

export const RECORD_BEFORE =
  'Before that: senior software engineer at Disney ABC and Verizon, and eight years running my own business.';

// "Three things I tell my team".
export const PRINCIPLES = [
  {
    title: 'Talk to the user, not about the user.',
    line: 'Engineers sit in the scoping calls and hear the problem firsthand.',
  },
  {
    title: 'Have an opinion before you have a ticket.',
    line: 'I want engineers to walk into planning with a point of view.',
  },
  {
    title: "Build it so I'm not needed.",
    line: "If the team can't ship and decide without me, I've built a dependency.",
  },
];

export const OUTSIDE_WORK = [
  { title: "People's Warden", line: 'Elected to represent the laity on my parish vestry.' },
  { title: 'Board member', line: 'Good Shepherd Manor, affordable senior housing in Leimert Park.' },
  { title: 'Referee', line: 'AYSO regional referee, U-12, most Saturdays.' },
  { title: 'Livestream producer', line: "My parish's Sunday service, live at 10 a.m." },
];
