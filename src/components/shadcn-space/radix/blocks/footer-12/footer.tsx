"use client";

// Adapted from Shadcn Space `footer-12` (free block), restyled to the Embolden brand.
import { motion, useReducedMotion } from "motion/react";
import Subfooter from "@/components/shadcn-space/radix/blocks/footer-12/subfooter";
import { Wordmark } from "@/components/brand/wordmark";
import { contact, whatsappLink } from "@/data/brand";

type FooterLink = { title: string; href: string; external?: boolean };

const footerColumns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Explore",
    links: [
      { title: "Collection", href: "#collection" },
      { title: "Our craft", href: "#craft" },
      { title: "Gifting", href: "#gifting" },
      { title: "Coming soon", href: "#coming-soon" },
    ],
  },
  {
    heading: "Help",
    links: [
      { title: "FAQ", href: "#faq" },
      { title: "Order on WhatsApp", href: whatsappLink("Hi Embolden!"), external: true },
      { title: contact.email, href: `mailto:${contact.email}` },
    ],
  },
  {
    heading: "Follow",
    links: [
      { title: "Instagram", href: contact.instagram, external: true },
      { title: contact.phoneDisplay, href: `tel:+${contact.whatsapp}` },
    ],
  },
];

const Footer = () => {
  const reduceMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  });

  return (
    <footer className="w-full bg-emerald-deep text-cream">
      <div className="h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-10">
          <motion.div {...reveal(0)} className="flex flex-col gap-5 lg:flex-1">
            <a href="#top" className="w-fit text-2xl text-gold">
              <Wordmark />
            </a>
            <p className="max-w-xs font-serif text-xl leading-snug text-cream/75">
              Luxury should be felt, not financed.
            </p>
            <p className="text-sm text-cream/55">Fine fragrances from {contact.city}, India.</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:flex lg:gap-14">
            {footerColumns.map((column, index) => (
              <motion.div key={column.heading} {...reveal(0.1 + index * 0.1)} className="flex flex-col gap-4 lg:w-48">
                <p className="eyebrow text-cream/50">{column.heading}</p>
                <ul className="flex flex-col">
                  {column.links.map(({ title, href, external }) => (
                    <li key={title}>
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="inline-block py-2.5 text-sm break-all text-cream/80 transition-all duration-200 hover:translate-x-1 hover:text-gold motion-reduce:hover:translate-x-0"
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div {...reveal(0.4)}>
          <Subfooter />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
