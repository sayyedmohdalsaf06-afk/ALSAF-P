# Syed Mohd Alsaf — Portfolio

A personal portfolio highlighting my projects, technical interests, and approach to building software.

**Live site:** [syed-mohd-alsaf.vercel.app](https://syed-mohd-alsaf.vercel.app)

## About the site

The portfolio brings together selected projects, a technical toolkit, education, and contact information. Project entries include descriptions, technology stacks, and links to available source code or live demos. The interface uses responsive layouts, locally hosted assets, and motion that respects the visitor's reduced-motion preference.

## Technology

- **Astro** for the site and static pages
- **TypeScript** for structured portfolio content
- **CSS** for layout, typography, and responsive styles
- **Motion** for selected animations
- **Vercel** for deployment

## Run locally

Install Node.js and npm, then run:

```sh
git clone https://github.com/sayyedmohdalsaf06-afk/ALSAF-P.git
cd ALSAF-P
npm ci
npm run dev
```

Open the local address printed in the terminal.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run check` | Check Astro and TypeScript files |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
src/
├── components/       Reusable interface components
├── content/          Portfolio information and project entries
├── pages/            Astro pages and page structure
└── styles/           Theme, layout, and motion styles
public/
├── fonts/            Locally hosted fonts and licenses
├── icons/            Technology icons and attribution
└── images/           Portfolio images
```

Edit `src/content/portfolio.ts` to update projects, skills, links, education, and other portfolio content. The first project in the list is featured. The site uses `public/resume.pdf` when present, or the résumé URL configured in the content file.

## Contact

Visit the [portfolio](https://syed-mohd-alsaf.vercel.app) for contact details and links to my work.
