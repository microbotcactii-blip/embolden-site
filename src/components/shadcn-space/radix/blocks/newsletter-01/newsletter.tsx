// Adapted from Shadcn Space `newsletter-01` (free block), restyled as Embolden's closing call to action.
// There is no mailing-list backend yet, so the form opens a pre-filled email to notes@embolden.in.
import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/brand/wordmark";
import { InstagramIcon } from "@/components/site/site-header";
import { contact, whatsappLink } from "@/data/brand";

export default function Newsletter() {
    const [email, setEmail] = useState("");

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent("Keep me posted on Embolden launches");
        const body = encodeURIComponent(`Please let me know when the 100 ml range and gel perfume launch.\n\nMy email: ${email}`);
        window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    };

    return (
        <section id="connect" aria-labelledby="connect-title" className="scroll-mt-16 bg-paper">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <div className="gold-glow relative isolate overflow-hidden rounded-card bg-[radial-gradient(100%_120%_at_50%_0%,#16523d_0%,#0f3b2c_45%,#082319_100%)] px-6 py-14 text-center sm:px-12 lg:py-16">
                    <img src="img/ingredients-wide.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full object-cover opacity-[0.07] mix-blend-screen" />
                    <div className="flex flex-col items-center gap-8">
                        <p className="text-sm text-cream/60">We don't just sell perfumes</p>
                        <h2 id="connect-title" className="max-w-3xl text-3xl leading-[1.15] font-semibold text-cream sm:text-5xl">
                            We bottle India's essence, and make it last.
                        </h2>
                        <p className="max-w-xl text-base text-cream/70">
                            Be first to hear about the 100 ml range, Umberto, Dark Regent and our gel perfume.
                        </p>
                        <form onSubmit={onSubmit} className="w-full max-w-xl">
                            <label htmlFor="notify-email" className="sr-only">Email address</label>
                            <InputGroup className="h-14 w-full rounded-none border-gold/40 bg-paper! ring-0">
                                <InputGroupInput
                                    id="notify-email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="h-full ps-5 text-base text-foreground placeholder:text-muted-foreground/70"
                                />
                                <InputGroupAddon align="inline-end" className="pe-1.5">
                                    <InputGroupButton
                                        type="submit"
                                        className="h-11 rounded-none bg-action px-5 text-[0.7rem] font-semibold tracking-[0.2em] text-action-fg uppercase hover:bg-action/90"
                                    >
                                        Notify me <ArrowRight className="size-4" />
                                    </InputGroupButton>
                                </InputGroupAddon>
                            </InputGroup>
                        </form>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <Button asChild variant="outline" className="h-11 rounded-none border-gold/50 bg-transparent px-5 text-[0.7rem] font-semibold tracking-[0.18em] text-cream uppercase hover:bg-gold/10 hover:text-cream dark:bg-transparent">
                                <a href={whatsappLink("Hi Embolden!")} target="_blank" rel="noreferrer">
                                    <MessageCircle /> WhatsApp
                                </a>
                            </Button>
                            <Button asChild variant="outline" className="h-11 rounded-none border-gold/50 bg-transparent px-5 text-[0.7rem] font-semibold tracking-[0.18em] text-cream uppercase hover:bg-gold/10 hover:text-cream dark:bg-transparent">
                                <a href={contact.instagram} target="_blank" rel="noreferrer">
                                    <InstagramIcon className="size-4" /> Instagram
                                </a>
                            </Button>
                        </div>
                        <Wordmark className="mt-4 text-sm text-gold/70" />
                    </div>
                </div>
            </div>
        </section>
    );
}
