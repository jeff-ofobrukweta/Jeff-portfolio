# Oghenerukevwe Jeff Ofobrukweta – Portfolio

Personal portfolio of Oghenerukevwe Jeff Ofobrukweta, a front end and full stack engineer. Built with **React 18**, **TypeScript** and **Vite**.

## Getting started

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
npm run build      # type-check and build to dist/
npm run preview    # serve the production build locally
```

Requires Node.js 18 or newer.

## Project structure

```
src/
  App.tsx                 page layout
  components/             one component per section
    Nav.tsx               sticky header and section links
    Hero.tsx              introduction, headline figures
    ArchitectureDiagram.tsx  SVG microfrontend diagram
    Work.tsx              project grid with category filters
    ProjectCard.tsx       one project, with stack tags and link
    Gallery.tsx           screenshot viewer with thumbnails
    Toolkit.tsx           skills grouped by area
    Certifications.tsx    certificates with credential links
    Career.tsx            timeline of roles
    Contact.tsx           contact details
  data/                   all content lives here – edit these files to update the site
    profile.ts            name, intro, contact details, headline figures
    projects.ts           selected work and screenshot paths
    skills.ts             toolkit groups
    certifications.ts     certificates
    career.ts             roles and dates for the timeline
  hooks/useMotion.ts      scroll-reveal animations
  types.ts                shared TypeScript types
  styles.css              layout and visual styles (responsive, light/dark, print)
  motion.css              transitions and animations
public/img/               project screenshots (16:9 JPEGs)
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). The live site is at
https://jeff-ofobrukweta.github.io/Jeff-portfolio/

One-time setup: in the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.

## Updating content

- **Add a project:** add an entry to `src/data/projects.ts` and put its screenshots in `public/img/`.
- **Add a certificate:** add an entry to `src/data/certifications.ts`.
- **Change a role or date:** edit `src/data/career.ts` (dates are decimal years, e.g. `2023.58` is August 2023).

## Notes

- Fully responsive (tested at 360, 390, 768 and 1280 px wide) and supports light and dark mode.
- Minimal motion: sections fade up on scroll, cards lift on hover, career bars grow in. All of it is off for visitors who prefer reduced motion, and in print.
- Fonts: Airbnb Cereal where installed locally, otherwise DM Sans.
- Print styles produce a compact A4 PDF version of the portfolio (File → Print → Save as PDF).
- Screenshots of client websites are shown to illustrate projects I worked on; all trademarks belong to their owners.
