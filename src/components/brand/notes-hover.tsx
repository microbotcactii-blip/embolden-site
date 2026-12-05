import * as React from "react";
import { cn } from "@/lib/utils";

export type Notes = { top: string[]; heart: string[]; base: string[] };

/**
 * Wraps an image area. On hover (or keyboard focus inside), a notes panel rises from the
 * bottom of that same area, so it never covers neighbouring content and behaves identically everywhere.
 */
export function NotesHover({
    notes,
    accent,
    title,
    label,
    className,
    style,
    focusable = true,
    wholeCard = false,
    children,
}: {
    notes: Notes;
    accent: string;
    title: string;
    label?: string;
    className?: string;
    style?: React.CSSProperties;
    focusable?: boolean;
    /** Also reveal when the enclosing `group` (e.g. a whole product card) is hovered or focused. */
    wholeCard?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div
            tabIndex={focusable ? 0 : undefined}
            className={cn("group/notes relative outline-none focus-visible:ring-3 focus-visible:ring-ring/60", className)}
            style={style}
        >
            {children}
            <div
                aria-hidden={!focusable}
                className={cn("pointer-events-none absolute inset-x-3 bottom-3 z-10 translate-y-1.5 rounded-card bg-ivory p-4 opacity-0 shadow-[0_18px_40px_-20px_rgba(15,59,44,0.35)] transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/notes:duration-200 group-focus-within/notes:duration-200 group-focus-within/notes:translate-y-0 group-focus-within/notes:opacity-100 group-hover/notes:translate-y-0 group-hover/notes:opacity-100 motion-reduce:translate-y-0", wholeCard && "group-hover:translate-y-0 group-hover:opacity-100 group-hover:duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100")}
            >
                <p className="text-xs text-muted-foreground">{label ? `${title} · ${label}` : title}</p>
                <dl className="mt-2 flex flex-col gap-1.5 text-left">
                    {([["Top", notes.top], ["Heart", notes.heart], ["Base", notes.base]] as const).map(([tier, list]) => (
                        <div key={tier} className="grid grid-cols-[3rem_1fr] items-baseline gap-2">
                            <dt className="text-xs font-semibold" style={{ color: accent }}>{tier}</dt>
                            <dd className="font-serif text-base leading-snug text-foreground">{list.join(", ")}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
