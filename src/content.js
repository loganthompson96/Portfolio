/*
 * Everything the page says. Edit here; the components only lay it out.
 * Text in [square brackets] is a placeholder to fill in before you deploy.
 */
import athenaBook from './assets/athena-book.jpg';
import athenaInsights from './assets/athena-insights.jpg';
import athenaSearch from './assets/athena-search.jpg';
import athena from './assets/athena.jpg';
import drivewiseAnalytics from './assets/drivewise-analytics.jpg';
import drivewiseForecast from './assets/drivewise-forecast.jpg';
import drivewiseLog from './assets/drivewise-log.jpg';
import drivewise from './assets/drivewise.jpg';
import financetrackerDebts from './assets/financetracker-debts.jpg';
import financetrackerInvestments from './assets/financetracker-investments.jpg';
import financetrackerTransactions from './assets/financetracker-transactions.jpg';
import financetracker from './assets/financetracker.jpg';
import pokertrackerNights from './assets/pokertracker-nights.jpg';
import pokertrackerStandings from './assets/pokertracker-standings.jpg';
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
 * screens: the app's screens, first one shown first. label names it under its thumbnail.
 * shape: 'phone' for tall screenshots, 'wide' for browser ones.
 * color: the panel behind the screenshots.
 * links: public pages for the project, such as its repo or App Store page. Leave a
 * private repo out: visitors would only see GitHub's 404.
 * The FinanceTracker and PokerTracker screenshots use made-up demo data. The Athena ones are its App Store screenshots.
 */
export const projects = [
  {
    name: 'DriveWise',
    kind: 'iOS app built with Swift, SwiftUI and MapKit',
    description:
      'Helps rideshare and delivery drivers decide where to go next. It scores every zone in real time from weather, traffic, flight arrivals, local events and restaurant density.',
    screens: [
      { label: 'Demand map', image: drivewise, alt: 'DriveWise demand map of Boise, with Boise Towne Square selected: high demand for DoorDash and the live signals behind it' },
      { label: 'Forecast', image: drivewiseForecast, alt: "DriveWise forecast: progress toward the daily goal, the best move right now and today's best window" },
      { label: 'Analytics', image: drivewiseAnalytics, alt: 'DriveWise analytics: earnings for the last 7 days, the best app and start time, and profit after costs by app' },
      { label: 'Log shift', image: drivewiseLog, alt: 'DriveWise form for logging a shift: the app, other apps running, start and end time, and pay' },
    ],
    shape: 'phone',
    links: [],
    color: '#CDEFEA',
  },
  {
    name: 'FinanceTracker',
    kind: 'Full-stack web app built with .NET 10, React 19 and PostgreSQL',
    description:
      'A private dashboard that brings bank, brokerage, crypto and loan accounts into one view. Data stays encrypted behind a master password, and a built-in MCP server lets Claude answer questions about spending and net worth.',
    screens: [
      { label: 'Dashboard', image: financetracker, alt: 'FinanceTracker dashboard with net worth, where the money sits, and upcoming payments (demo data)' },
      { label: 'Transactions', image: financetrackerTransactions, alt: 'FinanceTracker transactions, with search and filters by account and category (demo data)' },
      { label: 'Debts', image: financetrackerDebts, alt: 'FinanceTracker debts, showing where an extra dollar saves the most interest (demo data)' },
      { label: 'Investments', image: financetrackerInvestments, alt: 'FinanceTracker investments, with value by account (demo data)' },
    ],
    shape: 'wide',
    links: [],
    color: '#FFD7B5',
  },
  {
    name: 'PokerTracker',
    kind: 'Full-stack web app built with React, Node, Express and PostgreSQL',
    description:
      'Season standings for a recurring home game. Players log their own results, admins close each night only once it balances to zero, and access is by invitation.',
    screens: [
      { label: 'Tonight', image: pokertracker, alt: "PokerTracker's Tonight page, with a player's result shown on a playing card (demo data)" },
      { label: 'Standings', image: pokertrackerStandings, alt: "PokerTracker season standings, with each player's nights, average and total (demo data)" },
      { label: 'Nights', image: pokertrackerNights, alt: 'PokerTracker list of past nights and tournaments (demo data)' },
    ],
    shape: 'wide',
    links: [],
    color: '#FF8C69',
  },
  {
    name: 'Athena',
    kind: 'iOS app on the App Store, built with Swift, SwiftUI and Firebase',
    description: 'A reading tracker with Google Books search, annotations and reading streaks, synced across devices.',
    screens: [
      { label: 'Library', image: athena, alt: "Athena's library, showing three books in progress" },
      { label: 'Book details', image: athenaBook, alt: 'Athena book details, with reading progress at 29%' },
      { label: 'Insights', image: athenaInsights, alt: 'Athena insights: books read, pages turned and categories explored' },
      { label: 'Search', image: athenaSearch, alt: 'Athena search results from Google Books' },
    ],
    shape: 'phone',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/athena-book-tracker/id1517924291' },
      { label: 'Code on GitHub', href: 'https://github.com/heysaik/project-athena' },
    ],
    color: '#7FD1C7',
  },
];
