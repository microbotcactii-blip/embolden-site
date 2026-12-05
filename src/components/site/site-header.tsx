import { useEffect, useState } from "react"
import { MenuIcon, MessageCircle, Moon, Sun } from "lucide-react"
import { useTheme } from "@/lib/theme"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Wordmark } from "@/components/brand/wordmark"
import { contact, whatsappLink } from "@/data/brand"
import { cn } from "@/lib/utils"

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#craft", label: "Our craft" },
  { href: "#gifting", label: "Gifting" },
  { href: "#coming-soon", label: "Coming soon" },
  { href: "#faq", label: "FAQ" },
]

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export { InstagramIcon }

export function SiteHeader() {
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
        scrolled ? "bg-paper/90 text-heading shadow-[0_1px_0_var(--border)] backdrop-blur-md" : "bg-transparent text-cream",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="rounded-sm py-3 text-[15px] focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none sm:text-lg">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-2 text-sm opacity-85 transition-opacity after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:opacity-100 hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="relative grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-gold/15 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
          >
            <Sun
              aria-hidden="true"
              className="absolute size-[18px] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] dark:scale-100 dark:rotate-0 dark:opacity-100 scale-75 -rotate-45 opacity-0"
            />
            <Moon
              aria-hidden="true"
              className="absolute size-[18px] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] dark:scale-75 dark:rotate-45 dark:opacity-0"
            />
          </button>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Embolden on Instagram"
            className="hidden size-10 place-items-center rounded-full transition-colors hover:bg-gold/15 sm:grid"
          >
            <InstagramIcon className="size-[18px]" />
          </a>
          <Button
            asChild
            className={cn(
              "hidden h-10 rounded-none px-5 text-sm font-medium sm:inline-flex",
              scrolled ? "bg-action text-action-fg hover:bg-action/90" : "bg-gold text-emerald-deep hover:bg-gold-soft",
            )}
          >
            <a href={whatsappLink("Hi Embolden, I'd like to know more about your fragrances.")} target="_blank" rel="noreferrer">
              <MessageCircle />
              Connect
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="size-11 text-current hover:bg-gold/15 hover:text-current lg:hidden" aria-label="Open menu">
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm border-gold/30 bg-emerald-deep text-cream">
              <SheetHeader>
                <SheetTitle className="text-cream">
                  <Wordmark className="text-lg" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                {links.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a href={l.href} className="border-b border-gold/20 py-4 font-serif text-2xl text-cream/90 hover:text-gold">
                      {l.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 p-4">
                <Button asChild className="h-12 rounded-none bg-gold text-xs font-semibold tracking-[0.2em] text-emerald-deep uppercase hover:bg-gold-soft">
                  <a href={whatsappLink("Hi Embolden, I'd like to know more about your fragrances.")} target="_blank" rel="noreferrer">
                    <MessageCircle /> Chat on WhatsApp
                  </a>
                </Button>
                <a href={`mailto:${contact.email}`} className="text-center text-sm text-cream/70 hover:text-gold">
                  {contact.email}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
