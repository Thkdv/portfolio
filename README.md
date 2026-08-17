# Portfolio

My personal portfolio and résumé site — projects, experience, and how to reach me.

Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.
Fully static: no database, no client-side data fetching.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Static export into `out/` |
| `npx serve out` | Preview the built export |
| `npm run lint` | ESLint |

## How it's organised

All content lives in one file — [`src/content/profile.ts`](src/content/profile.ts).
Name, role, tagline, links, projects, experience, skills, and education are
typed exports there, and the components render whatever they find. Adding a
project means adding an object to an array; nothing else changes.

```
src/
  app/
    layout.tsx      metadata, fonts, pre-paint theme resolution
    page.tsx        section order
    globals.css     colour tokens for light and dark
    icon.svg        favicon
  components/       one component per section
  content/
    profile.ts      all site content
```

A few details worth knowing:

- **Theming.** Colours are CSS custom properties, redefined under a `.dark`
  class. An inline script in `layout.tsx` resolves the theme before first paint,
  so there's no flash of the wrong palette on load. The choice persists in
  `localStorage` and falls back to the OS setting.
- **Links.** Setting `github`, `linkedin`, or `resume` to `null` in `profile.ts`
  hides that link everywhere it appears.
- **Featured projects.** `featured: true` promotes a project to a full-width
  card at the top of the Selected work section.
- **Accessibility.** Semantic landmarks, visible keyboard focus states, and
  `prefers-reduced-motion` handling throughout.

## Deploying

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the
static export and publishes it to GitHub Pages.

Pages serves the site from `/portfolio` rather than the domain root, so CI sets
`NEXT_PUBLIC_BASE_PATH=/portfolio` at build time to prefix every route and
asset. Local builds leave it unset and stay at the root of `localhost:3000`.

`public/.nojekyll` matters more than it looks: without it, Pages runs the output
through Jekyll, which discards the `_next/` directory and takes every script and
stylesheet with it.
