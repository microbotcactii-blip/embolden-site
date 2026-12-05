import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/brand/wordmark"
import { giftSets, whatsappLink } from "@/data/brand"
import { Reveal } from "./reveal"

export function Gifting() {
  const reduce = useReducedMotion()
  const boxRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: boxRef, offset: ["start end", "center center"] })
  // Phones have no side room, so the box only grows a touch there.
  const maxScale = typeof window !== "undefined" && window.matchMedia("(min-width: 640px)").matches ? 1.1 : 1.04
  const boxScale = useTransform(scrollYProgress, [0, 1], [1, maxScale])

  return (
    <section id="gifting" aria-labelledby="gifting-title" className="relative scroll-mt-16 overflow-hidden bg-sand pt-20 pb-16 lg:pt-28 lg:pb-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 sm:px-6 lg:px-8">
        <div ref={boxRef} className="w-full max-w-2xl">
          <Reveal>
            <motion.img
              src="img/gift-box-clear.webp"
              alt="The Embolden emerald gift box with the gold Embolden logo"
              loading="lazy"
              width={1386}
              height={770}
              style={{ scale: reduce ? 1 : boxScale }}
              className="w-full will-change-transform"
            />
          </Reveal>
        </div>

        <div className="mt-14 flex w-full flex-col items-center gap-3 text-center">
          <Eyebrow>Gifting</Eyebrow>
          <h2 id="gifting-title" className="text-3xl leading-[1.15] font-semibold text-heading sm:text-4xl">
            A box that feels like an occasion.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every gift set arrives in our emerald box, finished in gold.
          </p>
        </div>

        <ul className="mt-8 grid w-full divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {giftSets.map((g) => (
            <li key={g.size} className="flex flex-col gap-1 px-5 py-5 text-center">
              <p className="text-xl font-semibold text-heading">{g.size}</p>
              <p className="text-sm text-muted-foreground">{g.title}</p>
            </li>
          ))}
        </ul>

        <Button asChild className="mt-8 h-12 gap-2.5 rounded-none bg-action px-8 text-sm font-medium text-action-fg hover:bg-action/90">
          <a href={whatsappLink("Hi Embolden, I'd like to order a gift set.")} target="_blank" rel="noreferrer">
            <MessageCircle /> Enquire about gifting
          </a>
        </Button>
      </div>
    </section>
  )
}
