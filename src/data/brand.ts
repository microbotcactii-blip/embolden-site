export type Audience = "Him" | "Her" | "Unisex"

export interface Fragrance {
  id: string
  name: string
  audience: Audience
  mood: string
  tagline: string
  story: string
  notes: { top: string[]; heart: string[]; base: string[] }
  /** brand accent used for the card wash and pills */
  color: string
  /** lighter accent for dark mode */
  colorDark: string
  image20: string
  image100?: string
  box100?: string
}

export const contact = {
  whatsapp: "918097852892",
  phoneDisplay: "+91 8097 852 892",
  email: "notes@embolden.in",
  instagram: "https://www.instagram.com/embolden.fragrance",
  city: "Powai, Mumbai",
}

export const whatsappLink = (text: string) =>
  `https://api.whatsapp.com/send?phone=${contact.whatsapp}&text=${encodeURIComponent(text)}`

export const fragrances: Fragrance[] = [
  {
    id: "coral-springs",
    name: "Coral Springs",
    audience: "Him",
    mood: "Citrus-aromatic",
    tagline: "Evokes the turquoise waters of the Indian Ocean.",
    story:
      "A refined, invigorating fragrance for men. Zesty lemon meets sophisticated rosemary and luscious pineapple, crafted for an enduring freshness that moves from outdoor adventures to the busiest workdays.",
    notes: {
      top: ["Lemon", "Rosemary", "Pineapple"],
      heart: ["Jasmine", "Orange Blossom", "Marine"],
      base: ["Oakmoss", "Musk", "Cedar", "Sandalwood"],
    },
    color: "#1b57c8",
    colorDark: "#4d86ef",
    image20: "img/coral-20ml.webp",
  },
  {
    id: "fuchsia-shine",
    name: "Fuchsia Shine",
    audience: "Her",
    mood: "Radiant & luxurious",
    tagline: "Frozen apple and peach with timeless warmth.",
    story:
      "A radiant, enduring fragrance with effervescent fruit up top and a nuanced floral heart that captures elegance and grace. Made for the discerning, modern professional.",
    notes: {
      top: ["Apple", "Peach"],
      heart: ["Jasmine", "Mimosa Blossom"],
      base: ["Sandalwood", "Oakmoss", "Vanilla", "Musk"],
    },
    color: "#b3277f",
    colorDark: "#e260b1",
    image20: "img/fuchsia-20ml.webp",
    image100: "img/fuchsia-100.webp",
    box100: "img/fuchsia-box.webp",
  },
  {
    id: "elysian",
    name: "Elysian",
    audience: "Her",
    mood: "Timeless elegance",
    tagline: "Refined grace resonating effortlessly across generations.",
    story:
      "An ode to timeless finesse. A graceful floral built around iris, jasmine and rose, made for special occasions and the impression that lingers long after you leave the room.",
    notes: {
      top: ["Bergamot", "Neroli", "Aldehydes"],
      heart: ["Iris", "Jasmine", "Rose"],
      base: ["Musk", "Sandalwood", "Amber", "Vanilla"],
    },
    color: "#dd7a17",
    colorDark: "#ee9a45",
    image20: "img/elysian-20ml.webp",
    image100: "img/elysian-100.webp",
    box100: "img/elysian-box.webp",
  },
  {
    id: "aplomb",
    name: "Aplomb",
    audience: "Unisex",
    mood: "Poised & contemporary",
    tagline: "Floral, citrus and spice in perfect balance.",
    story:
      "Vibrant florals with citrus and spicy accents, unfolding into musky, amber and woody undertones. Crafted for free spirits: effortless elegance with a nod to both casual sophistication and pop couture.",
    notes: {
      top: ["Orange", "Lemon", "Basil", "Bergamot"],
      heart: ["Rose", "Lavender", "Jasmine", "Lily"],
      base: ["Sandalwood", "Vanilla", "Amber", "Patchouli"],
    },
    color: "#11585c",
    colorDark: "#4cc4c9",
    image20: "img/aplomb-20ml.webp",
    image100: "img/aplomb-100.webp",
    box100: "img/aplomb-box.webp",
  },
  {
    id: "awesm",
    name: "Awesm",
    audience: "Him",
    mood: "Day to night",
    tagline: "100% indigenous composition. Commanding yet refined.",
    story:
      "A vivid opening that gracefully settles into a refined, enduring trail. Versatile enough for day and evening, and it keeps its charm even under sunlit skies.",
    notes: {
      top: ["Amber", "Sweet Florals", "Musk"],
      heart: ["Cedar", "Sandalwood", "Powdery"],
      base: ["Amber", "Patchouli", "Deep Woods"],
    },
    color: "#3a2b1d",
    colorDark: "#c9a37c",
    image20: "img/awesm-20ml.webp",
    image100: "img/awesm-100.webp",
    box100: "img/awesm-box.webp",
  },
]

export const pillars = [
  { title: "Identity", body: "Rooted in who you are", color: "text-[#2b2a8f] dark:text-[#9d9cf0]" },
  { title: "Presence", body: "8+ hours of lasting trail", color: "text-[#1f7a35] dark:text-[#7fd197]" },
  { title: "Emotion", body: "A memory in every note", color: "text-[#c2410c] dark:text-[#f29a6b]" },
]

export const craft = [
  {
    n: "01",
    title: "We blend our own parfum concentrate",
    body: "One of the only perfume houses in India that does. It gives us total control over every scent we make.",
    image: "img/lineup-20ml.webp",
  },
  {
    n: "02",
    title: "All three notes open, not just the top",
    body: "Precision-engineered longevity, so the top, heart and base each reveal themselves across 8+ hours.",
    image: "img/jasmine.webp",
  },
  {
    n: "03",
    title: "Rooted in indigenous ingredients",
    body: "Sandalwood, jasmine and deep Indian woods: the materials of India, composed with a modern hand.",
    image: "img/sandalwood.webp",
  },
  {
    n: "04",
    title: "Affordable luxury, the sweet spot",
    body: "Between mass market and ultra-premium imports. Premium craft at a price you can actually reach.",
    image: "img/ingredients-wide.webp",
  },
]

export const comparison = {
  columns: ["Mass market", "Embolden", "Imported luxury"],
  rows: [
    { label: "Own parfum concentrate", values: [false, true, true] },
    { label: "All 3 notes engineered", values: [false, true, "Varies"] },
    { label: "8+ hour longevity", values: [false, true, true] },
    { label: "Indigenous Indian identity", values: [false, true, false] },
    { label: "Luxury packaging", values: [false, true, true] },
    { label: "Price point", values: ["₹300 – ₹600", "₹900 – ₹1,999", "₹8,000+"] },
  ] as { label: string; values: (boolean | string)[] }[],
}

export const giftSets = [
  { size: "5 × 20 ml", title: "All five signatures", body: "Every Embolden scent in one emerald box. The easiest way to find your own.", image: "img/lineup-botanicals.webp" },
  { size: "2 × 50 ml", title: "A pair, day and night", body: "Two favourites side by side: one for the day, one for the evening.", image: "img/lineup-20ml.webp" },
  { size: "3 × 30 ml", title: "A trio of your choice", body: "Three scents, chosen by you, in a box made for giving.", image: "img/ingredients-grid.webp" },
]

export const faqs = [
  {
    q: "How long does an Embolden fragrance last?",
    a: "Each fragrance is engineered so the top, heart and base notes all open in turn, giving 8+ hours of lasting trail on skin.",
  },
  {
    q: "What makes Embolden different from other Indian brands?",
    a: "We blend our own parfum concentrate in-house, which very few Indian perfume houses do, and we compose with indigenous ingredients like sandalwood and jasmine. Every bottle comes in premium packaging, at a price far below imported luxury.",
  },
  {
    q: "Which sizes are available?",
    a: "Our signatures are available in 20 ml today, and as gift sets of 5 × 20 ml, 2 × 50 ml and 3 × 30 ml. A 100 ml range of Awesm, Aplomb, Elysian and Fuchsia Shine is coming soon.",
  },
  {
    q: "How do I choose the right fragrance?",
    a: "Start with the 5 × 20 ml Discovery Set to wear each one for a day. Or message us on WhatsApp with what you usually wear, and we'll suggest a match.",
  },
  {
    q: "What is gel perfume?",
    a: "Our upcoming ultra-luxury gel perfume is alcohol-free, hydrates the skin, lasts longer and stays close as a subtle scent bubble. It's also non-flammable and travel friendly. Coming soon.",
  },
  {
    q: "How do I order or gift in bulk?",
    a: "Reach us on WhatsApp, Instagram or by email at notes@embolden.in. Tell us what you need and we will put it together.",
  },
]

/** The fragrance accent that reads well on the current theme. */
export const accentFor = (f: Fragrance, theme: "light" | "dark") => (theme === "dark" ? f.colorDark : f.color)
