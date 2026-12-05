// Adapted from Shadcn Space `faq-01` (free block), restyled to the Embolden brand.
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlusIcon } from "lucide-react";
import { Eyebrow } from "@/components/brand/wordmark";
import { faqs } from "@/data/brand";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-32">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow>FAQs</Eyebrow>
          <h2 id="faq-title" className="text-3xl leading-[1.15] font-semibold text-emerald sm:text-4xl">
            Questions, answered.
          </h2>
          <p className="text-muted-foreground">
            Can't find what you're looking for? Write to us at{" "}
            <a href="mailto:notes@embolden.in" className="font-medium text-emerald underline decoration-gold underline-offset-4">
              notes@embolden.in
            </a>
            .
          </p>
        </div>
        <Accordion type="single" collapsible defaultValue="item-0" className="flex w-full flex-col gap-4 lg:col-span-8">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.q}
              value={`item-${index}`}
              className="group/item flex flex-col gap-3 rounded-card border border-border bg-ivory p-6 transition-colors data-open:border-gold/60 data-open:bg-[#fffaf0] last:border-b"
            >
              <AccordionTrigger className="cursor-pointer items-center gap-4 p-0 text-lg font-semibold text-emerald hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                {faq.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/50 text-gold-ink transition-colors group-data-open/item:bg-gold group-data-open/item:text-ivory">
                  <PlusIcon className="size-4 transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-45" />
                </span>
              </AccordionTrigger>
              <AccordionContent className="p-0 pr-12 text-base leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
