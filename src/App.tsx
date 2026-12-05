import { TooltipProvider } from "@/components/ui/tooltip"
import { SiteHeader } from "@/components/site/site-header"
import { Hero } from "@/components/site/hero"
import { Philosophy } from "@/components/site/philosophy"
import { Collection } from "@/components/site/collection"
import { Craft } from "@/components/site/craft"
import { Gifting } from "@/components/site/gifting"
import { ComingSoon } from "@/components/site/coming-soon"
import ProductOverviewBlock from "@/components/shadcn-space/radix/blocks/product-overview-04"
import Faq from "@/components/shadcn-space/radix/blocks/faq-01/faq"
import Newsletter from "@/components/shadcn-space/radix/blocks/newsletter-01/newsletter"
import Footer from "@/components/shadcn-space/radix/blocks/footer-12/footer"
import { TypeLab } from "@/lab/type-lab"

export default function App() {
  return (
    <TooltipProvider delayDuration={150}>
      <a
        href="#collection"
        className="sr-only z-[60] bg-gold px-4 py-2 text-emerald-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to collection
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Philosophy />
        <Collection />
        <ProductOverviewBlock />
        <Craft />
        <Gifting />
        <ComingSoon />
        <Faq />
        <Newsletter />
      </main>
      <Footer />
      {/* font-lab branch only: live font testing panel */}
      <TypeLab />
    </TooltipProvider>
  )
}
