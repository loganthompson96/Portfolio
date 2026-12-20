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
import financetrackerAskLoan from './assets/financetracker-ask-loan.jpg';
import financetrackerAskSpending from './assets/financetracker-ask-spending.jpg';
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
  // One line under the headline: who you are and what you build.
  intro: 'Full-stack .NET and AWS engineer who also ships iOS apps.',
  email: 'loganthompson96@gmail.com',
  github: 'https://github.com/loganthompson96',
  linkedin: 'https://www.linkedin.com/in/loganthompson96/',
  // Served from public/. Replace that file to update the resume.
  resume: `./Logan-Thompson-Resume.pdf?v=${import.meta.env.RESUME_VERSION}`,
  // The page that shows the resume, with a way back to the portfolio.
  resumePage: './resume.html',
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

/*
 * location: shown beside the role. note: a sticker after the numbers, or in their place while a job has none. summary: who you built for. stack: technology tags.
 * impact: the headline numbers, value big and label small. points: the rest of the work, briefly.
 * Leave a list empty to hide it.
 */
export const jobs = [
  {
    company: 'WinCo Foods',
    role: 'Software Engineer',
    dates: 'Jun 2026 – Present',
    note: 'Just started: more soon',
    summary:
      "Develop and maintain the retail software behind WinCo's grocery stores. Using agentic AI development to analyze, extend and improve a long-standing codebase.",
    stack: ['RPGLE / AS400', 'Python', 'C# / .NET', 'React', 'Agentic coding'],
    impact: [{ value: '140+', label: 'grocery stores run on the software I help develop' }],
    points: [
      'Built an AI skill grounded in source code and internal documentation, so developers and admins can ask how a system works and troubleshoot tickets',
    ],
  },
  {
    company: 'American Credit Acceptance',
    role: 'Software Engineer',
    dates: 'Nov 2022 – Jun 2026',
    summary:
      'Built full-stack web apps for the servicing side of an auto lender: the tools the business uses to manage loans after they are made, from vehicle recovery to valuations and reporting.',
    stack: ['C# / .NET', 'Angular', 'Python', 'AWS', 'SQL', 'Bamboo'],
    impact: [
      { value: '$2.9M', label: 'in business value from faster vehicle recovery, with new repossession logic in .NET' },
      { value: '$500k', label: 'a year in revenue from an Angular front end on a vehicle valuation API' },
      { value: '98%', label: 'shorter load times from rewriting database queries and lazy loading' },
    ],
    points: [
      'Architected and built cloud and on-prem applications with .NET, Angular and Python',
      'Built and maintained the Bamboo CI/CD pipelines, with SonarQube and JFrog Xray checking code quality and security before every release',
    ],
  },
];

/* Most recent first. */
export const education = [
  { school: 'UC Santa Cruz', study: 'B.S. Computer Science', dates: '2020 – 2022' },
  { school: 'American River College', study: 'Computer Science', dates: '2017 – 2020' },
];

/*
 * kind: what it is. stack: technology tags.
 * screens: the app's screens, first one shown first. label names it under its thumbnail.
 * shape: 'phone' for tall screenshots, 'wide' for browser ones.
 * size: the screenshots' width and height in pixels, so the page can lay them out before they load.
 * color: the panel behind the screenshots.
 * links: public pages for the project, such as its repo or App Store page. Leave a
 * private repo out: visitors would only see GitHub's 404.
 * The DriveWise shifts and the FinanceTracker and PokerTracker screenshots are made-up demo data. The Athena ones are its App Store screenshots.
 */
export const projects = [
  {
    name: 'FinanceTracker',
    kind: 'Full-stack web app',
    stack: ['.NET', 'React', 'PostgreSQL', 'MCP'],
    description:
      'A private dashboard that brings bank, brokerage, crypto and loan accounts into one view. Data stays encrypted behind a master password, and a built-in MCP server lets Claude answer questions about spending and net worth.',
    screens: [
      { label: 'Dashboard', image: financetracker, alt: 'FinanceTracker dashboard with net worth, where the money sits, and upcoming payments (demo data)' },
      { label: 'Ask: spending', image: financetrackerAskSpending, alt: "FinanceTracker's Ask page answering how much was spent last month by category, with a table of categories and the lookup it used (demo data)" },
      { label: 'Ask: payoff', image: financetrackerAskLoan, alt: "FinanceTracker's Ask page answering when the car loan is paid off with $100 extra a month, and how much of net worth is in crypto (demo data)" },
      { label: 'Transactions', image: financetrackerTransactions, alt: 'FinanceTracker transactions, with search and filters by account and category (demo data)' },
      { label: 'Debts', image: financetrackerDebts, alt: 'FinanceTracker debts, showing where an extra dollar saves the most interest (demo data)' },
      { label: 'Investments', image: financetrackerInvestments, alt: 'FinanceTracker investments, with value by account (demo data)' },
    ],
    shape: 'wide',
    size: [1600, 1200],
    links: [
      { label: 'Live demo', href: 'https://logan-finance-demo.onrender.com' },
      { label: 'Code on GitHub', href: 'https://github.com/loganthompson96/FinanceTracker' },
    ],
    color: '#FFD7B5',
  },
  {
    name: 'DriveWise',
    kind: 'iOS app',
    stack: ['Swift', 'SwiftUI', 'MapKit', 'WeatherKit', 'Python'],
    description:
      'Helps rideshare drivers decide when to drive and where to wait. It scores each zone in real time from the time of day, weather, airport rush hours, local events and nearby restaurants. The scoring was calibrated and tested against 169 million real rideshare trips from 2025–2026 in New York and Chicago.',
    screens: [
      { label: 'Demand map', image: drivewise, alt: 'DriveWise demand map: named zones around the city, each with its demand score, event pins, and the top zone marked High' },
      { label: 'Forecast', image: drivewiseForecast, alt: "DriveWise forecast: progress toward the daily goal, the best move right now, with a local event behind it, and today's best window" },
      { label: 'Analytics', image: drivewiseAnalytics, alt: 'DriveWise analytics: earnings for the last 7 days, the best app and start time, and profit after costs by app' },
      { label: 'Log shift', image: drivewiseLog, alt: 'DriveWise form for logging a shift: the app, other apps running, start and end time, and pay' },
    ],
    shape: 'phone',
    size: [639, 1391],
    links: [],
    color: '#CDEFEA',
  },
  {
    name: 'PokerTracker',
    kind: 'Full-stack web app',
    stack: ['React', 'Node', 'Express', 'PostgreSQL'],
    description:
      'All-time standings and player history for a recurring home game. Players log their own results, admins close each night and check it adds up to zero, and access is by one-time invite links. Money is kept in exact cents and the database enforces the rules.',
    screens: [
      { label: 'Tonight', image: pokertracker, alt: "PokerTracker's Tonight page, with a player's result shown on a playing card (demo data)" },
      { label: 'Standings', image: pokertrackerStandings, alt: "PokerTracker overall standings, with each player's nights, average and total (demo data)" },
      { label: 'Nights', image: pokertrackerNights, alt: 'PokerTracker list of past nights and tournaments (demo data)' },
    ],
    shape: 'wide',
    size: [1600, 1200],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/loganthompson96/PokerTracker' }],
    color: '#FF8C69',
  },
  {
    name: 'Athena',
    kind: 'iOS app on the App Store',
    stack: ['Swift', 'SwiftUI', 'Firebase', 'Cloud Firestore'],
    description: 'A reading tracker with Google Books search, annotations and reading streaks, synced across devices.',
    screens: [
      { label: 'Library', image: athena, alt: "Athena's library, showing three books in progress" },
      { label: 'Book details', image: athenaBook, alt: 'Athena book details, with reading progress at 29%' },
      { label: 'Insights', image: athenaInsights, alt: 'Athena insights: books read, pages turned and categories explored' },
      { label: 'Search', image: athenaSearch, alt: 'Athena search results from Google Books' },
    ],
    shape: 'phone',
    size: [600, 1298],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/athena-book-tracker/id1517924291' },
      { label: 'Code on GitHub', href: 'https://github.com/heysaik/project-athena' },
    ],
    color: '#7FD1C7',
  },
];
