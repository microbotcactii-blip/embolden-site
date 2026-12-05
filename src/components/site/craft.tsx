import { Check, X } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { SectionHeading, Wordmark } from "@/components/brand/wordmark"
import { comparison, fragrances } from "@/data/brand"
import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"

function Mark({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto size-5 text-[#1f7a35]" aria-label="Yes" />
  if (v === false) return <X className="mx-auto size-5 text-[#b42318]/80" aria-label="No" />
  return <span className="text-sm">{v}</span>
}

const timeline = [
  { tier: "Top", notes: "Bergamot, neroli", when: "0–1 h" },
  { tier: "Heart", notes: "Iris, jasmine, rose", when: "1–4 h" },
  { tier: "Base", notes: "Sandalwood, amber, musk, vanilla", when: "4–8 h +" },
]

const prices = [
  { label: "Mass market", range: "₹300 – ₹600", width: "7%" },
  { label: "Embolden", range: "₹900 – ₹1,999", width: "24%", us: true },
  { label: "Imported luxury", range: "₹8,000 +", width: "100%" },
]

const ingredients = Array.from(
  new Set(fragrances.flatMap((f) => [...f.notes.top, ...f.notes.heart, ...f.notes.base])),
).filter((n) => !["Sweet Florals", "Powdery", "Deep Woods", "Aldehydes", "Marine"].includes(n))
/** Eyedropper cursor (Lucide "pipette" paths, white halo for contrast); hotspot at the tip, bottom-left. */
const pipetteSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke-linecap='round' stroke-linejoin='round'><g stroke='#fffdf7' stroke-width='4.5'><path d='m2 22 1-1h3l9-9'/><path d='M3 21v-3l9-9'/><path d='m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z'/></g><g stroke='#0f3b2c' stroke-width='1.8'><path d='m2 22 1-1h3l9-9'/><path d='M3 21v-3l9-9'/><path d='m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z' fill='#c6a664'/></g></svg>`
const pipetteCursor = `url("data:image/svg+xml,${encodeURIComponent(pipetteSvg)}") 2 26, crosshair`

const featured = new Set(["Sandalwood", "Jasmine", "Rose", "Patchouli"])
/** Ingredient photos cropped from the brand deck (public/img/ing). */
const ingredientImages: Record<string, string> = {
  Rose: "rose",
  Lemon: "lemon",
  Lavender: "lavender",
  Jasmine: "jasmine",
  Sandalwood: "sandalwood",
  "Orange Blossom": "orange-blossom",
  Neroli: "orange-blossom",
  Amber: "amber",
  Vanilla: "vanilla",
  Patchouli: "patchouli",
  Pineapple: "pineapple",
  Bergamot: "bergamot",
  Oakmoss: "oakmoss",
  Apple: "apple",
}

export function Craft() {
  return (
    <section id="craft" aria-labelledby="craft-title" className="scroll-mt-16 bg-ivory pt-8 pb-16 lg:pt-10 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="left"
          eyebrow="What sets us apart"
          title={
            <span id="craft-title">
              Made the slow way, priced the fair way.
            </span>
          }
          className="max-w-3xl"
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {/* 1 — notes timeline */}
          <Reveal className="lg:col-span-2">
            <article className="rounded-card flex h-full flex-col gap-8 bg-emerald p-7 text-cream sm:p-9">
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold">All three notes open, not just the top.</h3>
                <p className="max-w-lg text-sm leading-relaxed text-cream/70">
                  Most perfumes fade after the opening. Ours are engineered so each layer gets its moment.
                </p>
              </div>
              <div className="mt-auto" role="img" aria-label="Elysian over eight hours: top notes for the first hour, heart notes until hour four, base notes beyond eight hours">
                <div className="flex h-2 w-full overflow-hidden">
                  <span className="w-[20%] bg-gold-soft" />
                  <span className="w-[34%] bg-gold" />
                  <span className="flex-1 bg-gradient-to-r from-[#a7864a] to-[#a7864a]/30" />
                </div>
                <div className="mt-4 grid grid-cols-[20%_34%_1fr] text-xs sm:text-sm">
                  {timeline.map((t) => (
                    <div key={t.tier} className="flex flex-col gap-1 pr-3">
                      <span className="font-semibold text-gold-soft">{t.tier}</span>
                      <span className="hidden font-serif text-base leading-snug text-cream/85 sm:block">{t.notes}</span>
                      <span className="text-cream/50">{t.when}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* 2 — price scale */}
          <Reveal delay={0.08}>
            <article className="rounded-card flex h-full flex-col gap-8 bg-cream p-7 sm:p-9">
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold text-emerald">Luxury you can actually reach.</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">Imported-house craft, at a fraction of the price.</p>
              </div>
              <ol className="mt-auto flex flex-col gap-4">
                {prices.map((p) => (
                  <li key={p.label} className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className={p.us ? "font-semibold text-emerald" : "text-muted-foreground"}>{p.label}</span>
                      <span className={p.us ? "font-semibold text-emerald" : "text-muted-foreground"}>{p.range}</span>
                    </div>
                    <div className="h-1.5 w-full bg-border">
                      <div className={p.us ? "h-full bg-gold" : "h-full bg-muted-foreground/30"} style={{ width: p.width }} />
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          {/* 3 — own concentrate */}
          <Reveal>
            <article className="rounded-card flex h-full flex-col justify-between gap-10 bg-cream p-7 sm:p-9">
              <p className="font-serif text-5xl leading-none text-gold-ink">In-house.</p>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold text-emerald">We blend our own parfum concentrate.</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  One of very few perfume houses in India that does, so every scent is ours from the first drop.
                </p>
              </div>
            </article>
          </Reveal>

          {/* 4 — ingredients */}
          <Reveal className="lg:col-span-2" delay={0.08}>
            <article className="rounded-card flex h-full flex-col gap-6 border border-border p-7 sm:p-9" style={{ cursor: pipetteCursor }}>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold text-emerald">Rooted in indigenous ingredients.</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">Every note in the collection, composed with a modern hand.</p>
              </div>
              <p className="mt-auto font-serif text-2xl leading-relaxed text-emerald/35 sm:text-3xl">
                {ingredients.map((name, i) => {
                  const img = ingredientImages[name]
                  return (
                    <span key={name}>
                      <span
                        className={cn(
                          "group/ing relative inline-block transition-colors duration-200",
                          featured.has(name) ? "text-gold-ink" : img && "hover:text-emerald",
                        )}
                      >
                        {name}
                        {img && (
                          <img
                            src={`img/ing/${img}.webp`}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            width={76}
                            height={76}
                            className="pointer-events-none absolute bottom-full left-1/2 z-10 size-[76px] -translate-x-1/2 translate-y-1 scale-95 rounded-full bg-white object-cover opacity-0 shadow-[0_6px_16px_-6px_rgba(15,59,44,0.5)] ring-1 ring-gold/50 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ing:translate-y-0 group-hover/ing:scale-100 group-hover/ing:opacity-100"
                          />
                        )}
                      </span>
                      {i < ingredients.length - 1 && <span aria-hidden="true"> · </span>}
                    </span>
                  )
                })}
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="flex flex-col gap-3 pb-8 text-center">
            <p className="eyebrow text-muted-foreground">How we compare</p>
            <p className="text-2xl font-semibold text-emerald sm:text-3xl">The only Indian house that does all of it.</p>
          </div>
          <div className="overflow-x-auto rounded-card border border-border bg-cream">
            <Table className="min-w-[640px]">
              <caption className="sr-only">Embolden compared with mass-market and imported luxury fragrance</caption>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="h-16 px-6 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Parameter</TableHead>
                  {comparison.columns.map((c) => (
                    <TableHead
                      key={c}
                      className={cn(
                        "h-16 text-center text-xs font-semibold tracking-[0.14em] uppercase",
                        c === "Embolden" ? "bg-gold/20 text-emerald" : "text-muted-foreground",
                      )}
                    >
                      {c === "Embolden" ? <Wordmark className="text-sm" /> : c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparison.rows.map((r) => (
                  <TableRow key={r.label} className="border-border hover:bg-gold/5">
                    <TableCell className="px-6 py-4 font-medium text-foreground">{r.label}</TableCell>
                    {r.values.map((v, i) => (
                      <TableCell key={i} className={cn("py-4 text-center", i === 1 && "bg-gold/15 font-semibold text-emerald")}>
                        <Mark v={v} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
