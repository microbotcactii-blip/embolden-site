/**
 * Type lab font catalog (font-lab branch only).
 * `gf` is the Google Fonts CSS2 family spec; `bundled` fonts ship with the site and need no request.
 */
export type FontCategory = "Geometric sans" | "Humanist & grotesk sans" | "Display serif" | "Text serif" | "Classical & inscriptional"

export interface LabFont {
  name: string
  category: FontCategory
  stack: string
  gf?: string
  bundled?: boolean
}

const sans = (n: string) => `'${n}', ui-sans-serif, system-ui, sans-serif`
const serif = (n: string) => `'${n}', Georgia, 'Times New Roman', serif`

export const FONTS: LabFont[] = [
  // Geometric sans
  { name: "Montserrat", category: "Geometric sans", stack: "'Montserrat Variable', ui-sans-serif, system-ui, sans-serif", bundled: true },
  { name: "Outfit", category: "Geometric sans", stack: sans("Outfit"), gf: "Outfit:wght@100..900" },
  { name: "Poppins", category: "Geometric sans", stack: sans("Poppins"), gf: "Poppins:wght@300;400;500;600;700" },
  { name: "Urbanist", category: "Geometric sans", stack: sans("Urbanist"), gf: "Urbanist:wght@100..900" },
  { name: "Jost", category: "Geometric sans", stack: sans("Jost"), gf: "Jost:wght@100..900" },
  { name: "Josefin Sans", category: "Geometric sans", stack: sans("Josefin Sans"), gf: "Josefin+Sans:wght@100..700" },
  { name: "Lexend", category: "Geometric sans", stack: sans("Lexend"), gf: "Lexend:wght@100..900" },
  { name: "Sora", category: "Geometric sans", stack: sans("Sora"), gf: "Sora:wght@100..800" },
  { name: "Red Hat Display", category: "Geometric sans", stack: sans("Red Hat Display"), gf: "Red+Hat+Display:wght@300..900" },
  { name: "Tenor Sans", category: "Geometric sans", stack: sans("Tenor Sans"), gf: "Tenor+Sans" },

  // Humanist & grotesk sans
  { name: "Inter", category: "Humanist & grotesk sans", stack: sans("Inter"), gf: "Inter:wght@100..900" },
  { name: "Manrope", category: "Humanist & grotesk sans", stack: sans("Manrope"), gf: "Manrope:wght@200..800" },
  { name: "DM Sans", category: "Humanist & grotesk sans", stack: sans("DM Sans"), gf: "DM+Sans:wght@100..1000" },
  { name: "Plus Jakarta Sans", category: "Humanist & grotesk sans", stack: sans("Plus Jakarta Sans"), gf: "Plus+Jakarta+Sans:wght@200..800" },
  { name: "Figtree", category: "Humanist & grotesk sans", stack: sans("Figtree"), gf: "Figtree:wght@300..900" },
  { name: "Work Sans", category: "Humanist & grotesk sans", stack: sans("Work Sans"), gf: "Work+Sans:wght@100..900" },
  { name: "Albert Sans", category: "Humanist & grotesk sans", stack: sans("Albert Sans"), gf: "Albert+Sans:wght@100..900" },
  { name: "Raleway", category: "Humanist & grotesk sans", stack: sans("Raleway"), gf: "Raleway:wght@100..900" },
  { name: "Space Grotesk", category: "Humanist & grotesk sans", stack: sans("Space Grotesk"), gf: "Space+Grotesk:wght@300..700" },
  { name: "Bricolage Grotesque", category: "Humanist & grotesk sans", stack: sans("Bricolage Grotesque"), gf: "Bricolage+Grotesque:wght@200..800" },
  { name: "Syne", category: "Humanist & grotesk sans", stack: sans("Syne"), gf: "Syne:wght@400..800" },

  // Display serif
  { name: "Playfair Display", category: "Display serif", stack: serif("Playfair Display"), gf: "Playfair+Display:ital,wght@0,400..900;1,400..900" },
  { name: "DM Serif Display", category: "Display serif", stack: serif("DM Serif Display"), gf: "DM+Serif+Display:ital@0;1" },
  { name: "Fraunces", category: "Display serif", stack: serif("Fraunces"), gf: "Fraunces:ital,wght@0,100..900;1,100..900" },
  { name: "Bodoni Moda", category: "Display serif", stack: serif("Bodoni Moda"), gf: "Bodoni+Moda:ital,wght@0,400..900;1,400..900" },
  { name: "Instrument Serif", category: "Display serif", stack: serif("Instrument Serif"), gf: "Instrument+Serif:ital@0;1" },
  { name: "Gloock", category: "Display serif", stack: serif("Gloock"), gf: "Gloock" },
  { name: "Prata", category: "Display serif", stack: serif("Prata"), gf: "Prata" },
  { name: "Italiana", category: "Display serif", stack: serif("Italiana"), gf: "Italiana" },

  // Text serif
  { name: "Cormorant Garamond", category: "Text serif", stack: "'Cormorant Garamond Variable', 'Cormorant Garamond', Georgia, serif", bundled: true },
  { name: "EB Garamond", category: "Text serif", stack: serif("EB Garamond"), gf: "EB+Garamond:ital,wght@0,400..800;1,400..800" },
  { name: "Lora", category: "Text serif", stack: serif("Lora"), gf: "Lora:ital,wght@0,400..700;1,400..700" },
  { name: "Libre Baskerville", category: "Text serif", stack: serif("Libre Baskerville"), gf: "Libre+Baskerville:ital,wght@0,400;0,700;1,400" },
  { name: "Newsreader", category: "Text serif", stack: serif("Newsreader"), gf: "Newsreader:ital,wght@0,200..800;1,200..800" },

  // Classical & inscriptional
  { name: "Cinzel", category: "Classical & inscriptional", stack: serif("Cinzel"), gf: "Cinzel:wght@400..900" },
  { name: "Marcellus", category: "Classical & inscriptional", stack: serif("Marcellus"), gf: "Marcellus" },
  { name: "Forum", category: "Classical & inscriptional", stack: serif("Forum"), gf: "Forum" },
  { name: "Bellefair", category: "Classical & inscriptional", stack: serif("Bellefair"), gf: "Bellefair" },
]

export const CATEGORIES: FontCategory[] = [
  "Geometric sans",
  "Humanist & grotesk sans",
  "Display serif",
  "Text serif",
  "Classical & inscriptional",
]

export const fontByName = (n: string) => FONTS.find((f) => f.name === n) ?? FONTS[0]

export interface TypeSettings {
  display: string
  body: string
  accent: string
  displayWeight: number
  displayTracking: number // em
  bodyScale: number // 1 = 16px root
}

export const DEFAULT_TYPE: TypeSettings = {
  display: "Montserrat",
  body: "Montserrat",
  accent: "Cormorant Garamond",
  displayWeight: 600,
  displayTracking: -0.01,
  bodyScale: 1,
}

export const PAIRINGS: { name: string; note: string; settings: TypeSettings }[] = [
  { name: "Embolden (current)", note: "Geometric sans with a Garamond accent", settings: DEFAULT_TYPE },
  { name: "Maison", note: "High-contrast Bodoni headlines, quiet sans", settings: { display: "Bodoni Moda", body: "Jost", accent: "Bodoni Moda", displayWeight: 500, displayTracking: -0.02, bodyScale: 1 } },
  { name: "Atelier", note: "Editorial Playfair over clean Inter", settings: { display: "Playfair Display", body: "Inter", accent: "Playfair Display", displayWeight: 500, displayTracking: -0.015, bodyScale: 1 } },
  { name: "Gallery", note: "Instrument Serif headlines, crisp grotesk", settings: { display: "Instrument Serif", body: "DM Sans", accent: "Instrument Serif", displayWeight: 400, displayTracking: -0.01, bodyScale: 1 } },
  { name: "Heritage", note: "Inscriptional Cinzel, warm Garamond text", settings: { display: "Cinzel", body: "Albert Sans", accent: "EB Garamond", displayWeight: 500, displayTracking: 0.02, bodyScale: 1 } },
  { name: "Soft modern", note: "Rounded Outfit with a Fraunces accent", settings: { display: "Outfit", body: "Outfit", accent: "Fraunces", displayWeight: 600, displayTracking: -0.02, bodyScale: 1 } },
  { name: "Quiet luxury", note: "Thin Italiana display, airy Raleway", settings: { display: "Italiana", body: "Raleway", accent: "Cormorant Garamond", displayWeight: 400, displayTracking: 0.01, bodyScale: 1 } },
  { name: "Contemporary", note: "Bricolage grotesk with Newsreader notes", settings: { display: "Bricolage Grotesque", body: "Manrope", accent: "Newsreader", displayWeight: 600, displayTracking: -0.025, bodyScale: 1 } },
]

const loaded = new Set<string>()
/** Inject one <link> per Google font so a single bad family never blocks the rest. */
export function loadFont(name: string) {
  const f = fontByName(name)
  if (f.bundled || !f.gf || loaded.has(f.name)) return
  loaded.add(f.name)
  const link = document.createElement("link")
  link.rel = "stylesheet"
  link.href = `https://fonts.googleapis.com/css2?family=${f.gf}&display=swap`
  link.dataset.typeLab = f.name
  document.head.appendChild(link)
}
export const loadAllFonts = () => FONTS.forEach((f) => loadFont(f.name))
