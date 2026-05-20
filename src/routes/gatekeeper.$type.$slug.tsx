import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { RatingBars } from "@/components/gatekeeper/RatingBars";
import { getEntry } from "@/data/gatekeeper";
import { TYPE_META, type GatekeeperType } from "@/data/gatekeeper/types";
import { gatekeeperItemLink } from "@/lib/links";
import { Button } from "@/components/ui/button";

import type { GatekeeperEntry } from "@/data/gatekeeper/types";

export const Route = createFileRoute("/gatekeeper/$type/$slug")({
  loader: ({ params }): { entry: GatekeeperEntry } => {
    const entry = getEntry(params.type as GatekeeperType, params.slug);
    if (!entry) throw notFound();
    return { entry };
  },
  head: ({ loaderData }) => {
    const e = loaderData?.entry;
    if (!e) {
      return { meta: [{ title: "Not found — Gatekeeper | HLTYBeings" }] };
    }
    return {
      meta: [
        { title: `${e.name} — parent rating ${e.hltyAge}+ | Gatekeeper | HLTYBeings` },
        { name: "description", content: e.verdict },
        { property: "og:title", content: `${e.name} — HLTYBeings rates this ${e.hltyAge}+` },
        { property: "og:description", content: e.verdict },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold">Rating not found</h1>
      <p className="mt-3 text-muted-foreground">We don't have this one rated yet.</p>
      <Link to="/gatekeeper" className="mt-5 inline-block font-bold text-primary hover:underline">
        Back to Gatekeeper search
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: EntryPage,
});

function EntryPage() {
  const { entry } = Route.useLoaderData() as { entry: GatekeeperEntry };
  const meta = TYPE_META[entry.type];
  const stricter = entry.hltyAge > entry.officialAge;

  return (
    <div className="overflow-hidden bg-background">
      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
          <Link
            to="/gatekeeper"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> Back to Gatekeeper
          </Link>
          <Reveal>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {meta.emoji} {meta.label}
              </span>
              <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                HLTYBeings rating: {entry.hltyAge}+
              </span>
              {stricter && (
                <span className="rounded-full bg-sun/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground">
                  Stricter than official ({entry.officialAge}+)
                </span>
              )}
            </div>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {entry.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{entry.publisher}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground">
              {entry.what}
            </p>
            <p className="mt-3 max-w-2xl rounded-2xl border-2 border-primary/30 bg-primary-soft/40 p-4 text-sm font-semibold text-foreground">
              <span className="font-bold uppercase tracking-wider text-primary">Verdict:</span>{" "}
              {entry.verdict}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-4xl gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2">
          <div className="rounded-2xl border-2 border-border/60 bg-card p-5 shadow-pop">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Risk dimensions (1 = none, 5 = severe)
            </p>
            <div className="mt-4">
              <RatingBars risks={entry.risks} />
            </div>
          </div>

          <div className="rounded-2xl border-2 border-border/60 bg-card p-5 shadow-pop">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Why kids love it</p>
            <p className="mt-2 text-sm text-foreground">{entry.whyKidsLoveIt}</p>
          </div>

          <div className="rounded-2xl border-2 border-mint-foreground/30 bg-mint/30 p-5 shadow-pop">
            <p className="text-[10px] font-bold uppercase tracking-wider text-mint-foreground">
              Talk-about-it script
            </p>
            <p className="mt-2 text-sm font-semibold text-foreground">{entry.talkScript}</p>
          </div>

          <div className="rounded-2xl border-2 border-border/60 bg-card p-5 shadow-pop">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Better alternatives</p>
            <ul className="mt-2 space-y-1 text-sm text-foreground">
              {entry.betterAlternatives.map((a: string) => (
                <li key={a} className="flex items-start gap-2">
                  <span className="text-primary">→</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
          <div className="rounded-3xl border-2 border-primary/30 bg-primary-soft/40 p-6 text-center shadow-pop">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Need a personal answer for your child?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Send us your situation — we'll reply with a custom script.
            </p>
            <Button asChild className="mt-4 gap-2 rounded-full font-bold">
              <a
                href={gatekeeperItemLink(meta.label, entry.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" /> Ask on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
