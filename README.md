# WildEarth Building

Static website for WildEarth Building — a small natural building and permaculture business. Built with [Astro 6](https://docs.astro.build), plain CSS (no Tailwind or UI framework), and deployed to Cloudflare Workers static asset hosting.

## Requirements

- **Node.js 22+** (see `engines` in `package.json` and `.node-version`)
- If you use nvm: `nvm use 22`

## Getting started

```sh
npm install
npm run dev
```

The dev server runs at [http://localhost:4321](http://localhost:4321).

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server at `localhost:4321`  |
| `npm run build`   | Build production site to `./dist/`          |
| `npm run preview` | Preview the production build locally        |
| `npm run deploy`  | Build and deploy to Cloudflare Workers      |

## Project structure

```text
/
├── public/                 # Static assets (favicon, future logo images)
├── src/
│   ├── components/         # Header, Nav, Footer
│   ├── content/
│   │   └── portfolio/      # Portfolio markdown entries
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/              # index, about, portfolio, contact
│   ├── styles/
│   │   └── global.css      # Brand tokens and base styles
│   └── content.config.ts   # Astro 6 content collections
├── astro.config.mjs
├── wrangler.jsonc          # Cloudflare Workers static assets config
└── package.json
```

## Design tokens

Colors and typography are defined as CSS custom properties in `src/styles/global.css`:

- **Colors:** charcoal, deep purple, sage, clay, earth, stone
- **Fonts:** Lora (headings), Montserrat (body) — loaded via Google Fonts in `BaseLayout.astro`

The header currently uses a text placeholder (`WildEarth` / `Building`). When isolated logo files are available, add them to `public/images/` and update `src/components/Header.astro`.

## Content collections

Portfolio entries live in `src/content/portfolio/` as Markdown files. The collection is defined in `src/content.config.ts` using Astro 6's loader-based API. A sample entry (`sample-project.md`) is included to verify the pipeline.

## Deploy to Cloudflare Workers

This site is a static build served from `./dist` via Workers static asset hosting (no Worker script required).

1. Log in to Cloudflare:

   ```sh
   npx wrangler login
   ```

2. Build and deploy:

   ```sh
   npm run deploy
   ```

3. You'll get a `*.workers.dev` URL immediately.

4. **Custom domain (later):** In the Cloudflare dashboard, go to Workers → your worker → Settings → Domains & Routes, and add your domain.

Update the `site` URL in `astro.config.mjs` when your production domain is confirmed.
