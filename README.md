# Portfolio

Personal site of Ahmed Ltayef, computer engineering student at ENICarthage (Tunis), working on AI
systems that cite their sources, know when they are unsure, and ask a person before they act.

Every claim on the site links to its source: a public repository, a README line or a certificate.

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- Motion, GSAP ScrollTrigger and Lenis for interaction and scrolling
- React Three Fiber for the one 3D element, loaded only on desktop when it comes into view
- Deployed on Vercel, with Vercel Analytics and Speed Insights

The design system (colour, type, spacing, motion) is described in [DESIGN.md](DESIGN.md).

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |

## Content

All text lives in `content/`. Each claim refers to an entry in `content/sources.ts`, which is what
the source markers on the page open. To add a project, add it to `content/projects.ts` with its
sources.

## Licence

Code under the [MIT License](LICENSE). Photos and personal content are not covered by the licence.
