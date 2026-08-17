# Portfolio

Personal portfolio and résumé site. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.

## Running it

```bash
npm run dev
```

Then open http://localhost:3000.

Other commands:

- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — ESLint

## Editing your content

Everything personal lives in one file: [`src/content/profile.ts`](src/content/profile.ts).

Name, role, tagline, about paragraphs, email, and links are in the `profile`
object at the top. Below that are four arrays — `projects`, `experience`,
`skills`, and `education`. Add, remove, or reorder entries freely; the layout
adapts to however many there are.

A few notes:

- Set `links.github`, `links.linkedin`, or `links.resume` to `null` to hide them.
- Mark a project `featured: true` to give it a full-width card at the top of the
  Selected work section.
- Drop your résumé PDF at `public/resume.pdf` and the Résumé button will serve it.

You shouldn't need to touch the components in `src/components/` unless you want
to change the layout itself.

## Structure

```
src/
  app/
    layout.tsx      page metadata, fonts, no-flash theme script
    page.tsx        assembles the sections in order
    globals.css     color tokens for light and dark
  components/       one component per section
  content/
    profile.ts      ← all your content
```

## Theming

Colors are CSS custom properties defined in `src/app/globals.css`. Change
`--accent` to recolor the site. The theme follows the OS setting by default; the
header toggle overrides it and remembers the choice in `localStorage`.

## Deploying

The site is fully static. Any host works — Vercel, Netlify, Cloudflare Pages,
GitHub Pages. Vercel is the least setup: push the repo to GitHub, import it at
vercel.com, and it builds with no configuration.
