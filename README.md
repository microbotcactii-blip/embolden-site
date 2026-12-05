# Embolden website

Marketing site for Embolden luxury perfumes, built with React, Vite, Tailwind CSS and shadcn/ui.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```powershell
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```powershell
npm run build
```

The finished site is written to `dist/`. Preview the built version with `npm run preview`.

## Hosting

The site deploys to GitHub Pages automatically. Every push to `main` runs
`.github/workflows/deploy.yml`, which builds the site and publishes it.
See `HOSTING.md` for the full step-by-step setup.

## Where things live

| What | Where |
| --- | --- |
| Fragrances, notes, FAQs, contact details | `src/data/brand.ts` |
| Page sections | `src/components/site/` |
| Colours, fonts, card radius | `src/index.css` |
| Images | `public/img/` |
| Logo | `public/logo.png` |
