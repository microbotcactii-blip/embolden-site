"use client";

// Adapted from Shadcn Space `product-overview-04` (free block), restyled to the Embolden brand:
// emerald / gold / cream, square edges, serif display type, and a WhatsApp order flow in place of a cart.
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, MessageCircle, Plus } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { NotesHover, type Notes } from "@/components/brand/notes-hover";

type GalleryImage = { src: string; alt: string; label?: string; cover?: boolean; bg?: string };

export interface ProductOverviewData {
    brand: string;
    title: string;
    kicker?: string;
    description: string;
    accent: string;
    sizes: {
        name: string;
        note?: string;
        outOfStock?: boolean;
    }[];
    notes: Notes;
    images: {
        main: GalleryImage;
        details: GalleryImage[];
    };
    accordionInfo: {
        title: string;
        content: string;
    }[];
    orderHref: (size: string) => string;
}

export interface ProductOverviewProps {
    product: ProductOverviewData;
    /** Optional control rendered above the gallery (e.g. a fragrance switcher). */
    switcher?: React.ReactNode;
}

export default function ProductOverview({ product, switcher }: ProductOverviewProps) {
    const { brand, title, kicker, description, accent, sizes, notes, images, accordionInfo, orderHref } = product;
    const [selectedSize, setSelectedSize] = React.useState(sizes.find((s) => !s.outOfStock) || sizes[0]);
    const [isLiked, setIsLiked] = React.useState(false);

    return (
        <section id="spotlight" aria-labelledby="spotlight-title" className="w-full scroll-mt-16 bg-paper">
            <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8 lg:pt-20 lg:pb-10">
                {switcher}
                <div className="grid grid-cols-1 items-start justify-center gap-10 lg:grid-cols-12">
                    {/* Image Gallery */}
                    <div className="lg:col-span-7">
                        <div className="hidden h-[620px] gap-4 md:flex">
                            <NotesHover
                                notes={notes}
                                accent={accent}
                                title={title}
                                label={images.main.label}
                                className={cn("flex flex-1 items-center justify-center overflow-hidden rounded-card [container-type:size]", !images.main.cover && "p-10")}
                                style={images.main.cover ? { backgroundColor: images.main.bg } : { background: `radial-gradient(70% 60% at 50% 65%, ${accent}38 0%, ${accent}10 55%, transparent 85%), var(--card)` }}
                            >
                                {images.main.cover ? (
                                    <img src={images.main.src} alt={images.main.alt} className="absolute inset-0 size-full object-contain" />
                                ) : (
                                    <img src={images.main.src} alt={images.main.alt} className="h-[min(88cqh,125cqw)] w-auto max-w-none object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.18)]" />
                                )}
                            </NotesHover>
                            {images.details.length > 0 && (
                                <div className="flex w-[240px] flex-col gap-4">
                                    {images.details.slice(0, 2).map((img) => (
                                        <NotesHover key={img.src} notes={notes} accent={accent} title={title} label={img.label} className="flex flex-1 items-center justify-center overflow-hidden rounded-card bg-sand p-4">
                                            <img src={img.src} alt={img.alt} loading="lazy" className="max-h-full w-auto object-contain" />
                                        </NotesHover>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Mobile: unified slider */}
                        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:hidden [scrollbar-width:none]">
                            {[images.main, ...images.details].map((img) => (
                                <div key={img.src} style={img.cover ? { backgroundColor: img.bg } : undefined} className={cn("relative flex aspect-[3/4] w-[78vw] max-w-[340px] shrink-0 snap-center items-center justify-center overflow-hidden rounded-card bg-sand", !img.cover && "p-6")}>
                                    <img src={img.src} alt={img.alt} className={img.cover ? "absolute inset-0 size-full object-contain" : "max-h-full w-auto object-contain"} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col gap-8 lg:col-span-5 lg:pl-6">
                        <div className="flex flex-col gap-5">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex flex-col gap-3">
                                    <span className="eyebrow text-muted-foreground">
                                        {brand}
                                    </span>
                                    <h2 id="spotlight-title" className="text-4xl font-semibold leading-tight tracking-[-0.01em] text-heading lg:text-5xl">
                                        {title}
                                    </h2>
                                    {kicker && <p className="font-serif text-xl text-gold-ink">{kicker}</p>}
                                </div>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                                    aria-pressed={isLiked}
                                    className="size-11 shrink-0 cursor-pointer rounded-full border-gold/60 bg-transparent hover:bg-gold/10"
                                    onClick={() => {
                                        setIsLiked(!isLiked);
                                        toast.success(isLiked ? "Removed from your wishlist" : "Saved to your wishlist");
                                    }}
                                >
                                    <Heart className={cn("size-4 text-heading transition-colors", isLiked && "fill-[var(--brand-gold)] text-gold-ink")} />
                                </Button>
                            </div>

                            <p className="text-base leading-relaxed text-muted-foreground">{description}</p>

                            {sizes.length > 0 && (
                                <fieldset className="flex flex-col gap-3">
                                    <legend className="eyebrow mb-3 text-[0.62rem] text-muted-foreground">Size</legend>
                                    <div className="flex flex-wrap gap-2">
                                        {sizes.map((size) => {
                                            const active = selectedSize.name === size.name;
                                            return (
                                                <Button
                                                    key={size.name}
                                                    type="button"
                                                    variant={active ? "default" : "outline"}
                                                    disabled={size.outOfStock}
                                                    aria-pressed={active}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={cn(
                                                        "h-auto min-h-11 flex-col gap-0 rounded-none px-5 py-2 text-sm font-semibold shadow-none",
                                                        active ? "cursor-default bg-action text-action-fg hover:bg-action" : "cursor-pointer border-gold/50 bg-transparent text-heading hover:bg-gold/10",
                                                        size.outOfStock && "cursor-not-allowed! opacity-60"
                                                    )}
                                                >
                                                    {size.name}
                                                    {size.note && <span className="text-[0.7rem] font-medium tracking-[0.06em] uppercase opacity-80">{size.note}</span>}
                                                </Button>
                                            );
                                        })}
                                    </div>
                                </fieldset>
                            )}
                        </div>

                        <Separator className="bg-gold/40" />

                        <div className="flex flex-col gap-3">
                            <Button asChild className="h-13 w-full cursor-pointer rounded-none bg-action text-xs font-semibold tracking-[0.04em] text-action-fg hover:bg-action/90">
                                <a href={orderHref(selectedSize.name)} target="_blank" rel="noreferrer">
                                    <MessageCircle />
                                    Order {selectedSize.name} on WhatsApp
                                </a>
                            </Button>
                            <p className="text-center text-xs text-muted-foreground">We reply personally, usually within the day.</p>
                        </div>

                        <div className="flex flex-col">
                            <Accordion type="single" collapsible className="w-full">
                                {accordionInfo.map((item, index) => (
                                    <React.Fragment key={item.title}>
                                        <Separator className="bg-border" />
                                        <AccordionItem value={`item-${index}`} className="border-none">
                                            <AccordionTrigger className="group/trigger py-5 text-base font-semibold text-heading hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                                                <div className="flex w-full items-center justify-between">
                                                    <span>{item.title}</span>
                                                    <Plus className="size-4 shrink-0 text-gold-ink transition-transform duration-500 ease-in-out group-aria-expanded/trigger:rotate-45" />
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-6 font-serif text-lg leading-relaxed text-muted-foreground">
                                                {item.content}
                                            </AccordionContent>
                                        </AccordionItem>
                                    </React.Fragment>
                                ))}
                            </Accordion>
                            <Separator className="bg-border" />
                        </div>

                        <p className="text-sm text-muted-foreground">
                            100 ml range coming soon
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
