import { createFileRoute } from "@tanstack/react-router";
import { RelatedResources } from "@/components/resources/RelatedResources";
import { useState, useMemo } from "react";
import { Reveal } from "@/components/site/Reveal";
import { RiskBadge } from "@/components/awareness/RiskBadge";
import { Input } from "@/components/ui/input";
import { Search, ExternalLink, MessageCircle, ChevronDown } from "lucide-react";
import { dangers, searchDangers, type DigitalDanger } from "@/data/awareness";
import { Button } from "@/components/ui/button";
import { dangerLink } from "@/lib/links";

export const Route = createFileRoute("/awareness/dangers")({
  head: () => ({
    meta: [
      { title: "Digital Dangers — Sextortion, Grooming, Scams | HLTYBeings" },
      {
        name: "description",
        content:
          "11 modern digital dangers facing kids — sextortion, grooming, AI deepfakes, doomscrolling — with what-to-do steps.",
      },
      { property: "og:title", content: "Digital Dangers — HLTYBeings" },
      {
        property: "og:description",
        content: "Modern online dangers with risk levels, warning signs and parent action steps.",
      },
    ],
  }),
  component: DangersPage,
});

function DangersPage() {
  const [q, setQ] = useState("");
  const list = useMemo(() => searchDangers(q), [q]);

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Digital <span className="text-brand-gradient">dangers</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Online risks that aren't viral challenges — sextortion, grooming, scams, AI fakes.
          </p>
        </Reveal>

        <div className="relative mt-8">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search dangers…"
            className="h-12 rounded-2xl border-2 pl-10 text-sm"
          />
        </div>

        <div className="mt-8 space-y-4">
          {list.map((d) => (
            <DangerCard key={d.id} danger={d} />
          ))}
          {list.length === 0 && (
            <p className="rounded-2xl bg-muted/50 p-8 text-center text-sm text-muted-foreground">
              No matches.
            </p>
          )}
        </div>
      </div>
      <RelatedResources route="/awareness/dangers" />
    </div>
  );
}

function DangerCard({ danger }: { danger: DigitalDanger }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-3xl border-2 border-border/60 bg-card shadow-pop">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-muted/30"
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <RiskBadge risk={danger.risk} size="sm" />
            {danger.ageMostAffected && (
              <span className="rounded-full bg-sky/40 px-2.5 py-0.5 text-[11px] font-semibold text-sky-foreground">
                {danger.ageMostAffected}
              </span>
            )}
          </div>
          <h3 className="mt-2 font-display text-xl font-bold text-foreground">{danger.danger}</h3>
          {danger.description && (
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{danger.description}</p>
          )}
        </div>
        <ChevronDown
          className={`size-5 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="space-y-4 border-t-2 border-border/40 bg-muted/20 p-5">
          {danger.keyStat && (
            <div className="rounded-2xl border-2 border-primary/20 bg-primary-soft p-3 text-sm font-semibold text-primary">
              📊 {danger.keyStat}
            </div>
          )}
          <Field label="Platforms">{danger.platforms}</Field>
          <Field label="Warning signs">{danger.warningSigns}</Field>
          <Field label="What to do">{danger.whatToDo}</Field>
          {danger.conversationStarter && (
            <div className="rounded-2xl border-2 border-primary/30 bg-card p-3 text-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                How to start the talk
              </p>
              <p className="mt-1 italic text-foreground">"{danger.conversationStarter}"</p>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3">
            {danger.sourceUrl && (
              <a
                href={danger.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <ExternalLink className="size-3.5" /> {danger.source ?? "Source"}
              </a>
            )}
            <Button asChild size="sm" className="ml-auto gap-2 rounded-full">
              <a href={dangerLink(danger.id)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-3.5" /> Send to WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  if (!children) return null;
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-foreground">{children}</p>
    </div>
  );
}
