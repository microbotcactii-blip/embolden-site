import ProductOverview, {
    type ProductOverviewData,
} from "@/components/shadcn-space/radix/blocks/product-overview-04/product-overview";
import { accentFor, fragrances, whatsappLink } from "@/data/brand";
import { useTheme } from "@/lib/theme";

const elysian = fragrances.find((f) => f.id === "elysian")!;

const baseData: Omit<ProductOverviewData, "accent"> = {
    brand: "Spotlight · For her",
    title: elysian.name,
    kicker: elysian.tagline,
    description: elysian.story,
    notes: elysian.notes,
    sizes: [
        { name: "20 ml", note: "Available now" },
        { name: "100 ml", note: "Coming soon", outOfStock: true },
    ],
    images: {
        main: { src: "img/elysian-100.webp", alt: "Elysian 100 ml eau de parfum bottle", label: "100 ml" },
        details: [
            { src: "img/elysian-box.webp", alt: "Elysian 100 ml presentation box in amber and burgundy", label: "100 ml box" },
            { src: "img/elysian-20ml.webp", alt: "Elysian 20 ml bottle", label: "20 ml" },
        ],
    },
    accordionInfo: [
        { title: "Top notes", content: elysian.notes.top.join(" · ") },
        { title: "Heart notes", content: elysian.notes.heart.join(" · ") },
        { title: "Base notes", content: elysian.notes.base.join(" · ") },
        {
            title: "How to wear it",
            content: "Spray on pulse points (wrists, neck, behind the ears) from a hand's length away. Don't rub: let all three layers open on their own.",
        },
    ],
    orderHref: (size) => whatsappLink(`Hi Embolden, I'd like to order Elysian (${size}).`),
};

export default function ProductOverviewBlock() {
    const { theme } = useTheme();
    return <ProductOverview product={{ ...baseData, accent: accentFor(elysian, theme) }} />;
}
