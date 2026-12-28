# brendanjhoffman.com

Brendan Hoffman's personal site: one static page built with [Astro](https://astro.build).

- `src/pages/index.astro` holds all of the text and the page structure.
- `src/styles/global.css` holds the design.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs dependencies (Node 22.23.4 or later) |
| `npm start` | Runs the site locally with live reload |
| `npm run build` | Builds the site to `build/` |
| `npm run preview` | Serves the built site locally |

## Publishing

Every push to `main` builds and publishes the site to GitHub Pages through
`.github/workflows/site.yml`. In the repository's Pages settings, the source
must be set to "GitHub Actions".
