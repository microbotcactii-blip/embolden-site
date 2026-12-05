import { useState } from "react"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SectionHeading } from "@/components/brand/wordmark"
import { NotesHover } from "@/components/brand/notes-hover"
import { accentFor, fragrances, whatsappLink, type Audience, type Fragrance } from "@/data/brand"
import { useTheme } from "@/lib/theme"
import { Reveal } from "./reveal"

type Filter = "All" | Audience

function NotePyramid({ f }: { f: Fragrance }) {
  const c = accentFor(f, useTheme().theme)
  const tiers = [
    { label: "Top", hint: "first 15 minutes", notes: f.notes.top },
    { label: "Heart", hint: "the next few hours", notes: f.notes.heart },
    { label: "Base", hint: "the lasting trail", notes: f.notes.base },
  ]
  return (
    <ol className="flex flex-col gap-4">
      {tiers.map((t) => (
        <li key={t.label} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-border pb-4 last:border-0">
          <div>
            <p className="eyebrow" style={{ color: c }}>
              {t.label}
            </p>
            <p className="mt-1 text-[0.7rem] text-muted-foreground">{t.hint}</p>
          </div>
          <p className="font-serif text-xl leading-snug text-foreground">{t.notes.join(" · ")}</p>
        </li>
      ))}
    </ol>
  )
}

function FragranceCard({ f, onOpen }: { f: Fragrance; onOpen: () => void }) {
  const c = accentFor(f, useTheme().theme)
  return (
    <Card className="group relative h-full gap-0 overflow-hidden rounded-[3px] border border-border bg-paper p-0 py-0 shadow-none ring-0 transition-colors duration-200 ease-out hover:border-gold/60">
      <button
        type="button"
        onClick={onOpen}
        className="flex h-full flex-col text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-inset"
        aria-label={`${f.name}: view notes and details`}
      >
        <NotesHover
          notes={f.notes}
          accent={c}
          title={f.name}
          label="20 ml"
          focusable={false}
          wholeCard
          className="flex h-72 items-end justify-center overflow-hidden"
          style={{ background: `radial-gradient(80% 70% at 50% 85%, ${c}2e 0%, ${c}0b 55%, transparent 80%), var(--card)` }}
        >
          <img
            src={f.image20}
            alt={`${f.name} 20 ml bottle`}
            loading="lazy"
            width={278}
            height={900}
            className="relative mb-6 h-56 w-auto"
          />
          <span aria-hidden="true" className="absolute bottom-5 h-3 w-24 rounded-[50%] bg-black/15 blur-md" />
        </NotesHover>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <h3 className="text-xl font-semibold text-heading">{f.name}</h3>
          <p className="text-sm text-muted-foreground">
            For {f.audience === "Unisex" ? "everyone" : f.audience.toLowerCase()} · {f.mood.toLowerCase()} · 20 ml
          </p>
          <p className="text-sm leading-relaxed text-foreground/80">{f.tagline}</p>
          <p className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-medium text-heading underline decoration-gold/60 underline-offset-4">
            View notes
            <ArrowUpRight className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </p>
        </div>
      </button>
    </Card>
  )
}

export function Collection() {
  const { theme } = useTheme()
  const [filter, setFilter] = useState<Filter>("All")
  const [open, setOpen] = useState<Fragrance | null>(null)
  const list = filter === "All" ? fragrances : fragrances.filter((f) => f.audience === filter)

  return (
    <section id="collection" aria-labelledby="collection-title" className="scroll-mt-16 bg-sand py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10">
          <SectionHeading
            eyebrow="The collection"
            title={<span id="collection-title">Five signatures. One for every you.</span>}
            intro="Each Embolden fragrance is composed so its top, heart and base all reveal themselves in turn, over 8+ hours on skin."
          />
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <TabsList variant="line" className="h-auto gap-2 p-0" aria-label="Filter fragrances">
              {(["All", "Him", "Her", "Unisex"] as Filter[]).map((t) => (
                <TabsTrigger
                  key={t}
                  value={t}
                  className="h-11 min-w-20 rounded-none border-0 px-4 text-sm font-medium text-muted-foreground shadow-none outline-none focus-visible:border-transparent focus-visible:bg-gold/10 focus-visible:ring-0 focus-visible:outline-none data-active:shadow-none data-active:text-heading after:bg-gold! after:h-px!"
                >
                  {t === "All" ? "All" : `For ${t === "Unisex" ? "all" : t.toLowerCase()}`}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {list.map((f, i) => (
            <Reveal
              key={f.id}
              delay={i * 0.07}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(20%-19.2px)]"
            >
              <FragranceCard f={f} onOpen={() => setOpen(f)} />
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        {open && (
          <DialogContent className="max-h-[92svh] gap-0 overflow-y-auto rounded-[3px] border-gold/40 bg-paper p-0 sm:max-w-3xl">
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <div
                className="relative flex min-h-64 items-center justify-center p-10"
                style={{ background: `radial-gradient(90% 80% at 50% 70%, ${accentFor(open, theme)}40 0%, ${accentFor(open, theme)}14 55%, transparent 85%), var(--card)` }}
              >
                <img src={open.image100 ?? open.image20} alt={`${open.name} bottle`} className={open.image100 ? "w-full max-w-72" : "h-64 w-auto"} />
              </div>
              <div className="flex flex-col gap-6 p-7 sm:p-9">
                <DialogHeader className="gap-3 text-left">
                  <p className="text-sm text-muted-foreground">
                    For {open.audience === "Unisex" ? "everyone" : open.audience.toLowerCase()} · {open.mood.toLowerCase()}
                  </p>
                  <DialogTitle className="text-3xl font-semibold text-heading">{open.name}</DialogTitle>
                  <DialogDescription className="text-base leading-relaxed text-muted-foreground">{open.story}</DialogDescription>
                </DialogHeader>
                <NotePyramid f={open} />
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="h-12 flex-1 rounded-none bg-action text-xs font-semibold tracking-[0.04em] text-action-fg hover:bg-action/90">
                    <a href={whatsappLink(`Hi Embolden, I'd like to order ${open.name}.`)} target="_blank" rel="noreferrer">
                      <MessageCircle /> Order on WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="h-12 flex-1 rounded-none border-gold text-xs font-semibold tracking-[0.04em] text-heading hover:bg-gold/10">
                    <a href="#gifting" onClick={() => setOpen(null)}>
                      Gift it
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
