import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SITEMAP } from "@/data/resources";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/sitemap")({
  head: () => ({
    meta: [
      { title: "Sitemap — HLTYBeings" },
      {
        name: "description",
        content: "All sections of the HLTYBeings site, organised by purpose and priority.",
      },
      { property: "og:title", content: "Sitemap — HLTYBeings" },
      {
        property: "og:description",
        content: "Full map of HLTYBeings — Awareness Hub, Tools, Resource Bank and more.",
      },
    ],
  }),
  component: SitemapPage,
});

const PRIORITY_TONE: Record<string, string> = {
  High: "bg-primary-soft text-primary",
  Medium: "bg-sky text-sky-foreground",
  Low: "bg-muted text-muted-foreground",
};

function SitemapPage() {
  return (
    <div className="bg-card">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="Sitemap"
          eyebrowTone="sky"
          title={<>Find every <span className="text-brand-gradient">section</span></>}
          description="Each route serves a distinct part of the parent journey — discover, learn, act, then convert."
        />

        <div className="mt-12 grid gap-3">
          {SITEMAP.map((s) => (
            <Link
              key={s.slug}
              to={s.slug as "/guides"}
              className="group flex flex-col gap-2 rounded-2xl border-2 border-border/60 bg-background p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-pop sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-bold text-foreground">{s.slug}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${PRIORITY_TONE[s.priority]}`}>
                    {s.priority}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {s.section}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
              </div>
              <ArrowRight className="size-5 text-primary transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
