import { cn } from "@/lib/utils"

/**
 * The official EMBOLD∃N logo (public/logo.png), applied as a CSS mask so it takes
 * the current text colour. Size it with font-size classes: height is 1em.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Embolden"
      className={cn("inline-block h-[1em] aspect-[586/54] bg-current align-middle", className)}
      style={{
        maskImage: "url(logo.png)",
        WebkitMaskImage: "url(logo.png)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  )
}

/** Plain section label, the way the deck titles its slides. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-sm font-medium uppercase tracking-[0.08em] text-muted-foreground", className)}>{children}</p>
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  className,
  dark,
}: {
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: "center" | "left"
  className?: string
  dark?: boolean
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start", className)}>
      <Eyebrow className={dark ? "text-cream/60" : undefined}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "max-w-3xl text-3xl leading-[1.15] font-semibold tracking-[-0.01em] sm:text-4xl lg:text-5xl",
          dark ? "text-cream" : "text-heading",
        )}
      >
        {title}
      </h2>
      {intro && <p className={cn("max-w-2xl text-base leading-relaxed", dark ? "text-cream/75" : "text-muted-foreground")}>{intro}</p>}
    </div>
  )
}
