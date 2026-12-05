import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "8+", label: "hours of lasting trail" },
  { value: "5,000+", label: "early adopters" },
  { value: "3", label: "notes engineered to open" },
  { value: "In-house", label: "parfum concentrate" },
]

export function Hero() {
  const reduce = useReducedMotion()
  const imageRef = useRef<HTMLDivElement>(null)
  // Grows 1.1x over the first ~500px of page scroll, starting from the top of the page.
  const { scrollY } = useScroll()
  const imageScale = useTransform(scrollY, [0, 500], [0.9, 0.99])
  const imageY = useTransform(scrollY, [0, 500], [0, 30])
  const rise = (d: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="relative isolate overflow-hidden bg-emerald-deep text-cream">
      {/* atmosphere: emerald depth + the deck's gold halo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_70%,#1a5a43_0%,#0f3b2c_38%,#082319_75%)]" />
      <div aria-hidden="true" className="absolute bottom-0 left-1/2 -z-10 size-[80vw] max-w-[1000px] -translate-x-1/2 translate-y-1/3 rounded-full bg-gold/20 blur-[120px]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-28 text-center sm:px-6 lg:px-8 lg:pt-28">
        <div className="flex w-full flex-col items-center gap-5">
          <motion.p {...rise(0.1)} className="text-sm text-cream/60">
            Luxury perfumes, made in India
          </motion.p>
          <motion.h1 {...rise(0.2)} className="text-[1.65rem] leading-[1.15] font-semibold tracking-[-0.015em] text-cream sm:text-4xl sm:whitespace-nowrap lg:text-[2.75rem]">
            Luxury should be <span className="text-gold">felt,</span> not financed.
          </motion.h1>
          <motion.p {...rise(0.35)} className="text-sm leading-relaxed text-cream/80 sm:text-base sm:whitespace-nowrap">
            Indian fine fragrance, blended in-house. Every note opens, and lasts all day.
          </motion.p>
          <motion.div {...rise(0.5)} className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button asChild className="group h-11 rounded-none bg-gold px-6 text-xs font-semibold tracking-[0.04em] text-emerald-deep hover:bg-gold-soft">
              <a href="#collection">
                Discover the collection
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-none border-gold/50 bg-transparent px-6 text-xs font-semibold tracking-[0.04em] text-cream hover:border-gold hover:bg-gold/10 hover:text-cream dark:bg-transparent"
            >
              <a href="#gifting">Explore gift sets</a>
            </Button>
          </motion.div>
        </div>

        {/* Lineup sits below the copy and expands as the visitor scrolls */}
        <div ref={imageRef} className="relative mt-6 w-full max-w-[min(54.4rem,calc((100svh-24rem)*1.785))] min-w-[18rem] sm:mt-8">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div style={{ scale: reduce ? 1 : imageScale, y: reduce ? 0 : imageY }} className="relative origin-top will-change-transform">
              <div aria-hidden="true" className="absolute inset-x-[10%] bottom-[8%] h-[30%] rounded-[50%] bg-gold/25 blur-3xl" />
              <img
                src="img/hero-lineup.webp"
                alt="The five Embolden 20 ml signatures (Awesm, Aplomb, Elysian, Fuchsia Shine and Coral Springs) with rose, raspberry, lemon, lavender, sandalwood, jasmine, orange and blueberry"
                className="relative w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
                width={1086}
                height={513}
                fetchPriority="high"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1 py-7 ${i % 2 === 1 ? "border-l border-gold/20 pl-6" : ""} ${i >= 2 ? "border-t border-gold/20 lg:border-t-0" : ""} lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0`}
            >
              <dt className="order-2 text-sm text-cream/65">{s.label}</dt>
              <dd className="order-1 text-3xl font-semibold text-gold sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
