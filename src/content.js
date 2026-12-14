/*
 * Everything the page says. Edit here; the components only lay it out.
 * Text in [square brackets] is a placeholder to fill in before you deploy.
 */
import athena from './assets/athena.jpg';
import drivewise from './assets/drivewise.jpg';
import financetracker from './assets/financetracker.jpg';
import pokertracker from './assets/pokertracker.jpg';

export const person = {
  name: 'Logan Thompson',
  headline: ['Software', 'Engineer'],
  email: 'loganthompson96@gmail.com',
  github: 'https://github.com/loganthompson96',
  linkedin: 'https://www.linkedin.com/in/loganthompson96/',
  // Served from public/. Replace that file to update the resume.
  resume: './Logan-Thompson-Resume.pdf',
};

/*
 * The colour of each section, top to bottom. The moving background paints them,
 * and each new one rolls in over the last on a wave.
 */
export const sectionColors = {
  top: '#CDEFEA',
  experience: '#7FD1C7',
  projects: '#062A3A',
  education: '#FFD7B5',
  contact: '#FF8C69',
};

export const jobs = [
  {
    company: 'WinCo Foods',
    role: 'Software engineer',
    dates: 'Jun 2026 to now',
    summary: '[One or two sentences on what you build at WinCo and who uses it.]',
    points: [
      "[A project or result you're proud of]",
      '[Another one, with a number if you have it]',
      '[Stack: languages and tools you use there]',
    ],
    art: 'store',
  },
  {
    company: 'American Credit Acceptance',
    role: 'Software engineer',
    dates: 'Nov 2022 to Jun 2026',
    summary:
      'Architected a full-stack .NET, Angular and AWS ECS application, shipped through Bamboo CI/CD gated by SonarQube and JFrog Xray.',
    points: [
      '$2.9M from repossession logic in .NET',
      '$500k a year from a valuation API front end in Angular',
      '98% faster page loads from query and lazy-loading work',
    ],
    longName: true,
    art: 'car',
  },
];

export const education = {
  school: 'UC Santa Cruz',
  degree: 'B.S. Computer Science, 2022',
  blurb:
    'Where I learned to program, under the redwoods, as a proud Banana Slug. Slow and steady, and always leaving a trail.',
};

/*
 * shape: 'phone' for a tall screenshot, 'wide' for a browser one.
 * color: the panel behind the screenshot.
 * links: public pages for the project, such as its repo or App Store page. Leave a
 * private repo out: visitors would only see GitHub's 404.
 * The FinanceTracker and PokerTracker screenshots use made-up demo data.
 */
export const projects = [
  {
    name: 'DriveWise',
    kind: 'iOS app built with Swift, SwiftUI and MapKit',
    description:
      'Helps rideshare and delivery drivers decide where to go next. It scores every zone in real time from weather, traffic, flight arrivals, local events and restaurant density.',
    image: drivewise,
    imageAlt: 'DriveWise demand map of Boise, with the selected zone showing $29 to $38 an hour',
    shape: 'phone',
    links: [],
    color: '#CDEFEA',
  },
  {
    name: 'FinanceTracker',
    kind: 'Full-stack web app built with .NET 10, React 19 and PostgreSQL',
    description:
      'A private dashboard that brings bank, brokerage, crypto and loan accounts into one view. Data stays encrypted behind a master password, and a built-in MCP server lets Claude answer questions about spending and net worth.',
    image: financetracker,
    imageAlt: 'FinanceTracker dashboard with net worth, where the money sits, and upcoming payments (demo data)',
    shape: 'wide',
    links: [],
    color: '#FFD7B5',
  },
  {
    name: 'PokerTracker',
    kind: 'Full-stack web app built with React, Node, Express and PostgreSQL',
    description:
      'Season standings for a recurring home game. Players log their own results, admins close each night only once it balances to zero, and access is by invitation.',
    image: pokertracker,
    imageAlt: "PokerTracker's Tonight page, with a player's result shown on a playing card (demo data)",
    shape: 'wide',
    links: [],
    color: '#FF8C69',
  },
  {
    name: 'Athena',
    kind: 'iOS app on the App Store, built with Swift, SwiftUI and Firebase',
    description: 'A reading tracker with Google Books search, annotations and reading streaks, synced across devices.',
    image: athena,
    imageAlt: "Athena's library, showing three books in progress",
    shape: 'phone',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/athena-book-tracker/id1517924291' },
      { label: 'Code on GitHub', href: 'https://github.com/heysaik/project-athena' },
    ],
    color: '#7FD1C7',
  },
];
