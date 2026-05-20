/**
 * Polished, layout-matching fallbacks for lazy-loaded home sections.
 * Reserves real height to avoid CLS, with a soft shimmer that matches the
 * site's section rhythm (eyebrow, title, grid of cards).
 */
import { cn } from "@/lib/utils";

type Props = {
  /** Visual height in pixels — pass the same value the real section settles at. */
  height?: number;
  /** Number of card placeholders in the bottom grid. */
  cards?: number;
  /** Background colour token to match the section's background. */
  tone?: "card" | "background" | "mesh" | "mint";
  /** Aria label for screen readers. */
  label?: string;
  className?: string;
};

const TONE_BG: Record<NonNullable<Props["tone"]>, string> = {
  card: "bg-card",
  background: "bg-background",
  mesh: "bg-mesh-soft",
  mint: "bg-mint/20",
};

export function SectionSkeleton({
  height = 520,
  cards = 3,
  tone = "card",
  label = "Loading section",
  className,
}: Props) {
  return (
    <section
      role="status"
      aria-label={label}
      aria-busy="true"
      className={cn("relative w-full", TONE_BG[tone], className)}
      style={{ minHeight: height }}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        {/* Eyebrow chip */}
        <div className="mx-auto h-6 w-32 animate-pulse rounded-full bg-muted/60" />
        {/* Title */}
        <div className="mx-auto mt-5 h-8 w-3/4 max-w-md animate-pulse rounded-lg bg-muted/60 sm:h-10" />
        <div className="mx-auto mt-3 h-5 w-2/3 max-w-sm animate-pulse rounded-lg bg-muted/40" />
        {/* Card grid */}
        <div
          className={cn(
            "mt-12 grid gap-5",
            cards >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2",
          )}
        >
          {Array.from({ length: cards }).map((_, i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-3xl border-2 border-border/40 bg-muted/40"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </section>
  );
}
