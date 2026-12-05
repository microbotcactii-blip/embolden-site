import { useState } from "react";
import ProductOverview, {
    type ProductOverviewData,
} from "@/components/shadcn-space/radix/blocks/product-overview-04/product-overview";
import { accentFor, fragrances, whatsappLink, type Fragrance } from "@/data/brand";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Gallery = ProductOverviewData["images"];

/** Spotlight imagery per fragrance. Studio shots fill the tile (`cover`); cut-outs sit on the accent glow. */
const galleries: Record<string, Gallery> = {
    elysian: {
        main: { src: "img/elysian-50-studio.webp", bg: "#fefefe", alt: "Elysian eau de parfum, 50 ml bottle with gold knurled cap", label: "50 ml", cover: true },
        details: [
            { src: "img/elysian-box.webp", alt: "Elysian 100 ml presentation box in amber and burgundy", label: "100 ml box" },
            { src: "img/elysian-20ml.webp", alt: "Elysian 20 ml bottle", label: "20 ml" },
        ],
    },
    aplomb: {
        main: { src: "img/aplomb-50-studio.webp", bg: "#eaeaea", alt: "Aplomb eau de parfum, 50 ml teal bottle with gold knurled cap", label: "50 ml", cover: true },
        details: [
            { src: "img/aplomb-box.webp", alt: "Aplomb 100 ml presentation box in teal with gold line art", label: "100 ml box" },
            { src: "img/aplomb-20ml.webp", alt: "Aplomb 20 ml bottle", label: "20 ml" },
        ],
    },
    "fuchsia-shine": {
        main: { src: "img/fuchsia-100-studio.webp", bg: "#f1f1f1", alt: "Fuchsia Shine eau de parfum, 100 ml magenta bottle with gold knurled cap", label: "100 ml", cover: true },
        details: [
            { src: "img/fuchsia-box.webp", alt: "Fuchsia Shine 100 ml presentation box in magenta", label: "100 ml box" },
            { src: "img/fuchsia-20ml.webp", alt: "Fuchsia Shine 20 ml bottle", label: "20 ml" },
        ],
    },
    awesm: {
        main: { src: "img/awesm-50-studio.webp", bg: "#fdfdfd", alt: "Awesm eau de parfum, 50 ml smoked brown bottle with gold knurled cap", label: "50 ml", cover: true },
        details: [
            { src: "img/awesm-box.webp", alt: "Awesm 100 ml presentation box in black with gold line art", label: "100 ml box" },
            { src: "img/awesm-20ml.webp", alt: "Awesm 20 ml bottle", label: "20 ml" },
        ],
    },
    "coral-springs": {
        main: { src: "img/coral-20ml.webp", alt: "Coral Springs 20 ml bottle", label: "20 ml" },
        details: [],
    },
};

const order = ["elysian", "aplomb", "fuchsia-shine", "awesm", "coral-springs"];
const spotlightFragrances = order.map((id) => fragrances.find((f) => f.id === id)!);

const audienceLabel = (f: Fragrance) => (f.audience === "Unisex" ? "For everyone" : `For ${f.audience.toLowerCase()}`);

function dataFor(f: Fragrance, accent: string): ProductOverviewData {
    return {
        brand: `Spotlight · ${audienceLabel(f)}`,
        title: f.name,
        kicker: f.tagline,
        description: f.story,
        accent,
        notes: f.notes,
        sizes: [
            { name: "20 ml", note: "Available now" },
            { name: "100 ml", note: "Coming soon", outOfStock: true },
        ],
        images: galleries[f.id],
        accordionInfo: [
            { title: "Top notes", content: f.notes.top.join(" · ") },
            { title: "Heart notes", content: f.notes.heart.join(" · ") },
            { title: "Base notes", content: f.notes.base.join(" · ") },
            {
                title: "How to wear it",
                content: "Spray on pulse points (wrists, neck, behind the ears) from a hand's length away. Don't rub: let all three layers open on their own.",
            },
        ],
        orderHref: (size) => whatsappLink(`Hi Embolden, I'd like to order ${f.name} (${size}).`),
    };
}

export default function ProductOverviewBlock() {
    const { theme } = useTheme();
    const [id, setId] = useState("elysian");
    const current = spotlightFragrances.find((f) => f.id === id)!;

    const switcher = (
        <div role="tablist" aria-label="Choose a fragrance to spotlight" className="mb-8 flex flex-wrap gap-2 lg:mb-10">
            {spotlightFragrances.map((f) => {
                const active = f.id === id;
                return (
                    <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setId(f.id)}
                        className={cn(
                            "flex h-11 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                            active ? "border-gold bg-sand text-heading" : "border-border text-muted-foreground hover:border-gold/60 hover:text-heading",
                        )}
                    >
                        <span aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: accentFor(f, theme) }} />
                        {f.name}
                    </button>
                );
            })}
        </div>
    );

    // keyed by fragrance so size / wishlist state resets on switch
    return <ProductOverview key={id} switcher={switcher} product={dataFor(current, accentFor(current, theme))} />;
}
