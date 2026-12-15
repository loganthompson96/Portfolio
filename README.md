# Portfolio

My portfolio site. Each section has its own sea colour and rolls in over the last on a wave, over flowing lines that ripple where the mouse is. It opens with a falling-letters headline and a cut-out photo, and the projects section holds still while each project rises in behind a wavy edge, playing through its screens with a filmstrip you can click.

**Stack:** React 19 (Vite), plain CSS modules, the Archivo font (self-hosted). No server and no database: it builds to static files and is hosted on GitHub Pages for free.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm test` | Unit and component tests |
| `npm run lint` | Check code style and common mistakes |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site, to check it before deploying |

## Change what it says

Every word on the page is in [`src/content.js`](src/content.js), and the components only lay it out. Text in **[square brackets]** is a placeholder and stays off the page.

- **Projects:** each project's `links` list (`{ label, href }`) holds its public pages, such as a repo or App Store page. Its `screens` list sets the screenshots it plays through, in order, each with the `label` shown under its thumbnail and `alt` text describing it. `shape` is `'phone'` or `'wide'`. The FinanceTracker and PokerTracker screenshots show made-up demo data.
- **Resume:** the site serves [`public/Logan-Thompson-Resume.pdf`](public/Logan-Thompson-Resume.pdf). Replace that file to update it.

Each section's colour is in `sectionColors` in [`src/content.js`](src/content.js); the background lines turn white over dark colours and black over light ones by themselves. Other colours are CSS variables at the top of [`src/global.css`](src/global.css). The photo is [`src/assets/portrait.png`](src/assets/portrait.png), a cut-out with a transparent background.

## Deploy

The site runs on GitHub Pages. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) lints, tests, builds and publishes on every push to `main`.

## Good to know

- The projects section is one screen tall per project and holds still while you scroll through it. On a phone it becomes a plain list instead.
- With "Reduce motion" on, the headline and photo don't animate, the background stays still and the slug stops crawling. Screenshots switch without the wave.
