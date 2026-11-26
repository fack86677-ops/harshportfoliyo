# Harsh Portfolio

Interactive 3D neon tubes landing stage paired with an editorial black-and-white video portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and `threejs-components`.

## Scripts

- `npm install` — Install dependencies
- `npm run dev` — Start local Vite development server
- `npm run lint` — Run `oxlint`
- `npm run build` — Run TypeScript check (`tsc -b`) and build production bundle to `dist/`
- `npm run preview` — Preview production build locally

## Routes

- `/` — Interactive 3D WebGL neon tubes stage (`TubesBackground`)
- `/explore` — Monochrome editorial portfolio with difference-blend cursor, infinite video marquee, 2-column project grid, and video lightbox

## Deploying on Vercel

`vercel.json` is preconfigured for Vite (`npm run build` → `dist/`) with SPA route rewrites for `/explore`.

1. Push this repository to GitHub.
2. Import the GitHub repository in [Vercel](https://vercel.com/new).
3. Keep the detected **Vite** settings and click **Deploy**.
