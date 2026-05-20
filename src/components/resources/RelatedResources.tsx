import { getResourcesByRoute } from "@/data/resources";
import { ResourceCard } from "./ResourceCard";
import { Reveal } from "@/components/site/Reveal";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Library } from "lucide-react";

type Props = {
  route: string;
  limit?: number;
  title?: string;
  eyebrow?: string;
};

export function RelatedResources({
  route,
  limit = 6,
  title = "From the Resource Bank",
  eyebrow = "Related",
}: Props) {
  const items = getResourcesByRoute(route).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Library className="size-3.5" /> {eyebrow}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {items.length} of {getResourcesByRoute(route).length} curated assets for this page.
            </p>
          </div>
          <Link
            to="/library"
            className="inline-flex items-center gap-1 rounded-full border-2 border-border/60 bg-background px-4 py-2 text-xs font-bold text-foreground transition hover:-translate-y-0.5 hover:border-primary/40"
          >
            See full bank <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r, i) => (
            <Reveal key={r.id} delay={Math.min(i * 50, 240)}>
              <ResourceCard resource={r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
