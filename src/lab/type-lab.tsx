import { useEffect, useState } from "react"
import { Check, Copy, RotateCcw, Type, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { CATEGORIES, DEFAULT_TYPE, FONTS, PAIRINGS, fontByName, loadAllFonts, loadFont, type TypeSettings } from "./fonts"

const STORAGE_KEY = "embolden-type-lab"

function readSaved(): TypeSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULT_TYPE, ...JSON.parse(raw) }
  } catch {
    /* ignore */
  }
  return DEFAULT_TYPE
}

function apply(s: TypeSettings) {
  const root = document.documentElement
  ;[s.display, s.body, s.accent].forEach(loadFont)
  root.style.setProperty("--type-display", fontByName(s.display).stack)
  root.style.setProperty("--type-body", fontByName(s.body).stack)
  root.style.setProperty("--type-accent", fontByName(s.accent).stack)
  root.style.setProperty("--type-display-weight", String(s.displayWeight))
  root.style.setProperty("--type-display-tracking", `${s.displayTracking}em`)
  root.style.setProperty("--type-body-scale", String(s.bodyScale))
  const custom = s.displayWeight !== DEFAULT_TYPE.displayWeight || s.displayTracking !== DEFAULT_TYPE.displayTracking
  root.classList.toggle("type-lab-custom", custom)
}

function cssFor(s: TypeSettings) {
  return `:root {
  --type-display: ${fontByName(s.display).stack};
  --type-body: ${fontByName(s.body).stack};
  --type-accent: ${fontByName(s.accent).stack};
  --type-display-weight: ${s.displayWeight};
  --type-display-tracking: ${s.displayTracking}em;
  --type-body-scale: ${s.bodyScale};
}`
}

function FontSelect({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-baseline justify-between text-xs font-semibold text-foreground">
        {label}
        <span className="font-normal text-muted-foreground">{hint}</span>
      </span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-10 w-full rounded-[3px] bg-paper" style={{ fontFamily: fontByName(value).stack }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" sideOffset={4} className="z-[90] max-h-80 w-(--radix-select-trigger-width) rounded-[3px]">
          {CATEGORIES.map((c) => (
            <SelectGroup key={c}>
              <SelectLabel className="text-[0.68rem] tracking-[0.06em] uppercase">{c}</SelectLabel>
              {FONTS.filter((f) => f.category === c).map((f) => (
                <SelectItem key={f.name} value={f.name} style={{ fontFamily: f.stack }} className="text-[15px]">
                  {f.name}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </label>
  )
}

function Range({ label, value, display, min, max, step, onChange }: { label: string; value: number; display: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="flex items-baseline justify-between text-xs font-semibold text-foreground">
        {label}
        <span className="font-normal tabular-nums text-muted-foreground">{display}</span>
      </span>
      <Slider value={[value]} min={min} max={max} step={step} onValueChange={([v]) => onChange(v)} aria-label={label} />
    </div>
  )
}

export function TypeLab() {
  const [open, setOpen] = useState(false)
  const [s, setS] = useState<TypeSettings>(readSaved)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    apply(s)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
    } catch {
      /* ignore */
    }
  }, [s])

  useEffect(() => {
    if (open) loadAllFonts() // so every option previews in its own face
  }, [open])

  const set = (patch: Partial<TypeSettings>) => setS((p) => ({ ...p, ...patch }))
  const activePairing = PAIRINGS.find((p) => JSON.stringify(p.settings) === JSON.stringify(s))?.name ?? ""

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="type-lab"
        className="fixed bottom-5 left-5 z-[70] flex h-12 cursor-pointer items-center gap-2 rounded-full border border-gold/50 bg-paper px-4 text-sm font-medium text-heading shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] transition-colors hover:border-gold"
      >
        <Type className="size-4 text-gold-ink" aria-hidden="true" />
        Type lab
      </button>

      <aside
        id="type-lab"
        aria-label="Type lab"
        className={`fixed inset-y-0 left-0 z-[80] flex w-[min(92vw,380px)] flex-col border-r border-border bg-paper text-foreground shadow-[24px_0_60px_-30px_rgba(0,0,0,0.5)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-heading">Type lab</p>
            <p className="text-xs text-muted-foreground">Test font roles live. Saved in this browser only.</p>
          </div>
          <Button variant="ghost" size="icon-lg" onClick={() => setOpen(false)} aria-label="Close type lab">
            <X />
          </Button>
        </header>

        <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-5">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold">Pairing preset</span>
            <Select value={activePairing} onValueChange={(name) => setS(PAIRINGS.find((p) => p.name === name)!.settings)}>
              <SelectTrigger className="h-10 w-full rounded-[3px] bg-paper">
                <SelectValue placeholder="Custom" />
              </SelectTrigger>
              <SelectContent position="popper" sideOffset={4} className="z-[90] w-(--radix-select-trigger-width) rounded-[3px]">
                {PAIRINGS.map((p) => (
                  <SelectItem key={p.name} value={p.name} style={{ fontFamily: fontByName(p.settings.display).stack }} className="text-[15px]">
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-xs text-muted-foreground">
              {PAIRINGS.find((p) => p.name === activePairing)?.note ?? "Custom mix: pick any preset to reset the combination."}
            </span>
          </label>

          <div className="h-px bg-border" />

          <FontSelect label="Display" hint="Headlines" value={s.display} onChange={(display) => set({ display })} />
          <Range label="Display weight" value={s.displayWeight} display={String(s.displayWeight)} min={300} max={800} step={100} onChange={(displayWeight) => set({ displayWeight })} />
          <Range label="Display tracking" value={s.displayTracking} display={`${s.displayTracking.toFixed(3)} em`} min={-0.05} max={0.08} step={0.005} onChange={(displayTracking) => set({ displayTracking })} />

          <div className="h-px bg-border" />

          <FontSelect label="Body" hint="UI and paragraphs" value={s.body} onChange={(body) => set({ body })} />
          <Range label="Base size" value={s.bodyScale} display={`${Math.round(16 * s.bodyScale)} px`} min={0.875} max={1.125} step={0.0625} onChange={(bodyScale) => set({ bodyScale })} />

          <div className="h-px bg-border" />

          <FontSelect label="Accent" hint="Quotes and notes" value={s.accent} onChange={(accent) => set({ accent })} />

          <div className="h-px bg-border" />

          {/* Specimen */}
          <div className="flex flex-col gap-3 rounded-[3px] border border-border bg-sand p-4">
            <p className="text-[0.68rem] tracking-[0.06em] text-muted-foreground uppercase">Specimen</p>
            <p className="text-3xl leading-tight text-heading" style={{ fontFamily: "var(--type-display)", fontWeight: s.displayWeight, letterSpacing: `${s.displayTracking}em` }}>
              Luxury should be felt.
            </p>
            <p className="text-xl leading-snug text-heading" style={{ fontFamily: "var(--type-display)", fontWeight: s.displayWeight, letterSpacing: `${s.displayTracking}em` }}>
              Five signatures, one for every you.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Indian fine fragrance, blended in-house. Every note opens, and lasts all day.
            </p>
            <p className="font-serif text-xl leading-snug text-gold-ink">Bergamot · Neroli · Iris · Jasmine</p>
            <p className="text-xs text-muted-foreground">
              Aa Bb Cc 0123456789 ₹1,999 · {s.display} / {s.body} / {s.accent}
            </p>
          </div>
        </div>

        <footer className="grid grid-cols-2 gap-2 border-t border-border px-5 py-4">
          <Button variant="outline" className="h-10 gap-2 rounded-[3px]" onClick={() => setS(DEFAULT_TYPE)}>
            <RotateCcw /> Reset
          </Button>
          <Button
            className="h-10 gap-2 rounded-[3px] bg-action text-action-fg hover:bg-action/90"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(cssFor(s))
                setCopied(true)
                setTimeout(() => setCopied(false), 1600)
              } catch {
                /* clipboard blocked */
              }
            }}
          >
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy CSS"}
          </Button>
        </footer>
      </aside>
    </>
  )
}
