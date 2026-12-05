# Type lab (font-lab branch)

A private playground for choosing Embolden's typefaces. This branch is **not published**: GitHub Pages only deploys `main`.

## Run it

```powershell
git checkout font-lab
```

```powershell
npm run dev
```

Open http://localhost:5173 and click **Type lab** (bottom-left).

## The type system

Every piece of text on the site uses one of three roles, defined as CSS variables in `src/index.css`:

| Role | Variable | Used for |
| --- | --- | --- |
| Display | `--type-display` | Headlines (h1–h3, dialog titles) |
| Body | `--type-body` | Navigation, buttons, paragraphs, labels |
| Accent | `--type-accent` | Serif quotes, fragrance notes, "In-house." |

Plus three tuning values: `--type-display-weight`, `--type-display-tracking` and `--type-body-scale` (1 = 16 px base).

## In the panel

- **Pairing preset**: 8 curated combinations (Embolden, Maison, Atelier, Gallery, Heritage, Soft modern, Quiet luxury, Contemporary).
- **Display / Body / Accent**: pick from 38 fonts in 5 groups: geometric sans, humanist & grotesk sans, display serif, text serif, classical & inscriptional. Each option previews in its own face.
- **Display weight & tracking**, **Base size**: fine-tune.
- **Specimen**: headline, subhead, paragraph, notes and figures in the chosen mix.
- **Copy CSS**: copies the `:root { --type-… }` block for the current mix.
- Your choice is remembered in this browser.

## Making a choice permanent

1. Click **Copy CSS** in the panel.
2. Send it to Claude (or paste the values into the `:root` type block in `src/index.css` on `main`).
3. Fonts other than Montserrat and Cormorant Garamond also need installing for production (for example `npm install @fontsource-variable/<font-name>` and an `@import` in `src/index.css`), so the live site doesn't depend on Google Fonts.

The font list lives in `src/lab/fonts.ts`; add a font by adding one line there.
