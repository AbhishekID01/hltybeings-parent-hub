import { createFileRoute, Link } from "@tanstack/react-router";
import { RelatedResources } from "@/components/resources/RelatedResources";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { RiskBadge } from "@/components/awareness/RiskBadge";
import { EmergencyCallout } from "@/components/awareness/EmergencyCallout";
import { Input } from "@/components/ui/input";
import { Search, AlertTriangle } from "lucide-react";
import { symptoms, getChallengeByName } from "@/data/awareness";

export const Route = createFileRoute("/awareness/symptoms")({
  head: () => ({
    meta: [
      { title: "Symptom Lookup — What did you notice? | HLTYBeings" },
      {
        name: "description",
        content:
          "Type a symptom you noticed in your child — get the likely challenges and immediate action steps.",
      },
      { property: "og:title", content: "Symptom Lookup — HLTYBeings" },
      {
        property: "og:description",
        content: "Symptom-first search: what you noticed → possible causes + immediate action.",
      },
    ],
  }),
  component: SymptomsPage,
});

const QUICK_CHIPS = symptoms.slice(0, 6).map((s) => s.symptom);

function SymptomsPage() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    if (!q.trim()) return symptoms;
    const needle = q.toLowerCase();
    return symptoms.filter(
      (s) =>
        s.symptom.toLowerCase().includes(needle) ||
        s.alsoLookFor?.toLowerCase().includes(needle) ||
        s.possibleChallenges.some((c) => c.toLowerCase().includes(needle)),
    );
  }, [q]);

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            What did <span className="text-brand-gradient">you notice?</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Search a sign you spotted. Get likely causes and what to do right now.
          </p>
        </Reveal>

        <div className="mt-6">
          <EmergencyCallout>
            If your child is unconscious, not breathing, or in crisis — <strong>CALL 112 / 911 NOW</strong>.
            Begin CPR if trained.
          </EmergencyCallout>
        </div>

        <div className="relative mt-8">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. burns on arm, locked door, smell on clothes…"
            className="h-12 rounded-2xl border-2 pl-10 text-sm"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setQ(c)}
              className="rounded-full border-2 border-border bg-card px-3 py-1 text-[11px] font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          {list.map((s, i) => (
            <Reveal key={i} delay={i * 30}>
              <article className="rounded-3xl border-2 border-border/60 bg-card p-5 shadow-pop">
                <div className="flex flex-wrap items-start gap-3">
                  <RiskBadge risk={s.risk} size="sm" />
                  <h3 className="flex-1 font-display text-lg font-bold text-foreground">
                    {s.symptom}
                  </h3>
                </div>
                {s.possibleChallenges.length > 0 && (
                  <div className="mt-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Possible causes
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {s.possibleChallenges.map((name) => {
                        const c = getChallengeByName(name);
                        return c ? (
                          <Link
                            key={name}
                            to="/awareness/challenges"
                            className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                          >
                            {name} →
                          </Link>
                        ) : (
                          <span
                            key={name}
                            className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground"
                          >
                            {name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
                {s.immediateAction && (
                  <div className="mt-4 flex gap-3 rounded-2xl border-2 border-risk-5/40 bg-risk-5/10 p-3 text-sm">
                    <AlertTriangle className="size-4 shrink-0 text-risk-5" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-risk-5">
                        Immediate action
                      </p>
                      <p className="mt-0.5 text-foreground">{s.immediateAction}</p>
                    </div>
                  </div>
                )}
                {s.alsoLookFor && (
                  <p className="mt-3 text-xs text-muted-foreground">
                    <span className="font-bold uppercase tracking-wider">Also look for: </span>
                    {s.alsoLookFor}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
          {list.length === 0 && (
            <p className="rounded-2xl bg-muted/50 p-8 text-center text-sm text-muted-foreground">
              No matches. Try a different word, or browse all challenges.
            </p>
          )}
        </div>
      </div>
      <RelatedResources route="/awareness/symptoms" />
    </div>
  );
}
