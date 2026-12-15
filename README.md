# Rene Hofilena · developer portfolio

Source for https://rene0121.github.io/dev/, my portfolio for software engineering roles.

Static site built with [Astro](https://astro.build). Every push to `main` builds the site, checks that every internal link resolves, and deploys to GitHub Pages through GitHub Actions (`.github/workflows/deploy.yml`). Pull requests run the same build and link check without deploying.

## Run it locally

Needs Node 22.

```sh
npm ci
npm run dev       # http://localhost:4321/dev/
npm run build     # static site in dist/
node scripts/check-links.mjs
```

## Where things live

| Change | File |
| --- | --- |
| Projects, experience, skills, contact links | `src/data/site.ts` |
| Home page layout | `src/pages/index.astro` |
| Case studies (one Markdown file each) | `src/pages/work/*.md` |
| Shared header, footer, colors and fonts | `src/layouts/Base.astro` |
| Resume PDF | `public/Rene-Hofilena-Resume.pdf` |

To add a project: write `src/pages/work/<name>.md` with the same front matter as `ping.md`, then add a card to `featured` in `src/data/site.ts` with `href: 'work/<name>'`.

## Content rules

- DigiPen course code belongs to DigiPen, so it is never committed here. Case studies describe the work and may show screenshots of my own code.
- Team projects describe only my sections and credit the team.
- No phone number on the site or in the public resume.
