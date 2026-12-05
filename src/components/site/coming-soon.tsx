import { Droplets, Plane, ShieldCheck, Sparkles, Timer, Wind } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { SectionHeading } from "@/components/brand/wordmark"
import { fragrances } from "@/data/brand"
import { useTheme } from "@/lib/theme"
import { Reveal } from "./reveal"

const gelBenefits = [
  { icon: Wind, label: "Alcohol free" },
  { icon: Droplets, label: "Deep skin hydration" },
  { icon: Timer, label: "Enhanced longevity" },
  { icon: Sparkles, label: "Subtle scent bubble" },
  { icon: ShieldCheck, label: "Soothing, non-flammable" },
  { icon: Plane, label: "Travel friendly" },
]

const ultra = [
  { name: "Umberto", img: "img/umberto.webp", box: "img/umberto-box.webp" },
  { name: "Dark Regent", img: "img/dark-regent.webp", box: "img/dark-regent-box.webp" },
]

export function ComingSoon() {
  const { theme } = useTheme()
  const range100 = fragrances.filter((f) => f.box100)
  return (
    <section id="coming-soon" aria-labelledby="soon-title" className="relative scroll-mt-16 overflow-hidden bg-emerald-deep py-24 text-cream lg:py-32">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-0 size-[900px] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Coming soon"
          title={
            <span id="soon-title">
              The next chapter.
            </span>
          }
          intro="A 100 ml range of our best-loved signatures, an ultra-luxury line, and a new way to wear fragrance."
        />

        {/* 100 ml range */}
        <div className="mt-16 flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-gold/25 pb-4">
            <h3 className="text-xl font-semibold text-gold">100 ml range</h3>
            <span className="text-sm text-cream/60">
              Coming soon
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {range100.map((f, i) => (
              <Reveal key={f.id} delay={i * 0.08}>
                <figure
                  className="group relative aspect-[4/5] overflow-hidden rounded-card"
                  style={{
                    background:
                      theme === "dark"
                        ? `linear-gradient(180deg, color-mix(in oklab, ${f.color} 40%, #07120f) 0%, color-mix(in oklab, ${f.color} 55%, #10251f) 40%, color-mix(in oklab, ${f.color} 35%, #2d5a53) 100%)`
                        : `linear-gradient(180deg, color-mix(in oklab, ${f.color} 45%, #120c07) 0%, color-mix(in oklab, ${f.color} 60%, #2a1d12) 38%, color-mix(in oklab, ${f.color} 28%, #f1e4cf) 100%)`,
                  }}
                >
                  <figcaption className="absolute inset-x-0 top-0 z-10 p-4">
                    <p className="text-sm font-semibold text-cream">{f.name}</p>
                    <p className="text-xs text-cream/70">100 ml</p>
                  </figcaption>
                  <img
                    src={f.box100}
                    alt={`${f.name} 100 ml box`}
                    loading="lazy"
                    className="absolute inset-0 size-full object-contain px-6 pt-14 pb-5 drop-shadow-[0_24px_24px_rgba(0,0,0,0.3)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Ultra luxury + gel */}
        <div className="mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-gold/25 pb-4">
              <h3 className="text-xl font-semibold text-gold">Ultra luxury</h3>
              <span className="text-sm text-cream/60">
                Coming soon
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-4">
              {ultra.map((u, i) => (
                <Reveal key={u.name} delay={i * 0.1} className="h-full">
                  <figure className="group relative aspect-[3/4] h-full overflow-hidden rounded-card lg:aspect-auto lg:min-h-[26rem] border border-gold/40 bg-[radial-gradient(80%_70%_at_50%_40%,#2a2a2a_0%,#0b0b0b_100%)]">
                    <img src={u.img} alt={`${u.name} 100 ml bottle`} loading="lazy" className="absolute inset-0 size-full object-contain p-4 transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-105" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 text-center">
                      <p className="text-sm font-bold tracking-[0.18em] text-gold-soft uppercase">{u.name}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-3">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-gold/25 pb-4">
              <h3 className="text-xl font-semibold text-gold">Gel perfume</h3>
              <span className="text-sm text-cream/60">New technology</span>
            </div>
          <Reveal className="flex-1" delay={0.1}>
            <div className="grid h-full overflow-hidden rounded-card border border-gold/40 sm:grid-cols-2">
              <div className="relative aspect-[4/5] bg-[#1a120b] sm:aspect-auto">
                <img src="img/gel-hands.webp" alt="An open Embolden gel perfume jar with its gold lid, resting in two hands" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_60%]" />
              </div>
              <div className="flex flex-col gap-5 bg-[#0d3225] p-7">
                <p className="text-2xl leading-tight font-semibold">Worn like a second skin.</p>
                <ul className="grid grid-cols-1 gap-3 text-sm text-cream/85 sm:grid-cols-1 xl:grid-cols-2">
                  {gelBenefits.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3">
                      <Icon className="size-4 shrink-0 text-gold" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="mt-auto w-fit text-left text-xs text-cream/55 underline decoration-gold/40 underline-offset-4 hover:text-cream/80">
                      Why gel?
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-64 rounded-none bg-[#f2ead5] text-[#0c1d1a]">
                    Without alcohol the scent sits closer to skin and evaporates slower, so it lasts longer and is gentle enough for daily wear.
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
