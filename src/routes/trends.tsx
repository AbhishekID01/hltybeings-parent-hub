import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { dangers } from "@/data/awareness/dangers";
import { challenges } from "@/data/awareness/challenges";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/trends")({
  head: () => ({
    meta: [
      { title: "Trends to Watch — Dangerous Online Trends | HLTYBeings" },
      {
        name: "description",
        content: "60+ dangerous online trends and challenges with risk levels, evidence and parent action steps.",
      },
      { property: "og:title", content: "Trends to Watch — HLTYBeings" },
      {
        property: "og:description",
        content: "Risk-rated catalogue of the trends putting kids at risk online — and what to do.",
      },
    ],
  }),
  component: TrendsPage,
});

type Row = {
  id: string;
  source: "danger" | "challenge";
  name: string;
  risk: number | null;
  description: string;
  whatToDo: string | null;
  platforms: string | null;
  age: string | null;
};

function buildRows(): Row[] {
  const a: Row[] = dangers.map((d) => ({
    id: d.id,
    source: "danger",
    name: d.danger,
    risk: d.risk,
    description: d.description ?? "",
    whatToDo: d.whatToDo,
    platforms: d.platforms,
    age: d.ageMostAffected,
  }));
  const b: Row[] = challenges.map((c) => ({
    id: c.id,
    source: "challenge",
    name: c.name,
    risk: c.risk,
    description: c.description ?? "",
    whatToDo: c.emergencyAction ?? null,
    platforms: c.platforms ?? null,
    age: c.ageMostAtRisk ?? null,
  }));
  return [...a, ...b];
}

function TrendsPage() {
  const rows = useMemo(buildRows, []);
  const [risk, setRisk] = useState<0 | 3 | 4 | 5>(0);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return rows.filter((r) => {
      const okR = risk === 0 || (r.risk ?? 0) >= risk;
      if (!okR) return false;
      if (!qq) return true;
      return [r.name, r.description, r.platforms, r.age].filter(Boolean).join(" ").toLowerCase().includes(qq);
    });
  }, [rows, risk, q]);

  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-destructive/5 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Trends to Watch"
            eyebrowTone="berry"
            title={<><span className="text-destructive">{rows.length}+</span> dangerous online trends, risk-rated</>}
            description="Sourced from our Awareness Hub. Filter by risk level. Each entry has evidence and a clear next step."
          />
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { v: 0 as const, label: "All" },
                { v: 3 as const, label: "Risk 3+" },
                { v: 4 as const, label: "Risk 4+" },
                { v: 5 as const, label: "Critical (5)" },
              ].map((b) => (
                <button
                  key={b.v}
                  onClick={() => setRisk(b.v)}
                  className={[
                    "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                    risk === b.v
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                  ].join(" ")}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search trends, platforms, age…"
              className="w-full rounded-full border-2 border-border/60 bg-card px-4 py-2 text-sm focus:border-primary focus:outline-none sm:max-w-xs"
            />
          </div>

          <p className="mt-4 text-xs font-semibold text-muted-foreground">
            Showing {filtered.length} of {rows.length}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => (
              <article key={r.id} className="rounded-3xl border-2 border-border/60 bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={[
                      "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                      (r.risk ?? 0) >= 5
                        ? "bg-destructive text-destructive-foreground"
                        : (r.risk ?? 0) >= 4
                          ? "bg-berry/20 text-berry"
                          : "bg-sun text-sun-foreground",
                    ].join(" ")}
                  >
                    Risk {r.risk ?? "?"}/5
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {r.source === "danger" ? "Danger" : "Challenge"}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-tight text-foreground">{r.name}</h3>
                <p className="mt-2 line-clamp-4 text-xs text-muted-foreground">{r.description}</p>
                {r.platforms && (
                  <p className="mt-2 text-[11px] text-muted-foreground"><strong className="text-foreground">Where:</strong> {r.platforms}</p>
                )}
                {r.age && (
                  <p className="mt-1 text-[11px] text-muted-foreground"><strong className="text-foreground">Age:</strong> {r.age}</p>
                )}
                {r.whatToDo && (
                  <p className="mt-3 rounded-2xl bg-mint/30 p-3 text-xs font-semibold text-foreground">
                    {r.whatToDo}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border-2 border-border/60 bg-muted/30 p-6 text-center">
            <p className="text-sm text-muted-foreground">
              Looking for the deeper encyclopedia? Visit the{" "}
              <Link to="/awareness" className="font-semibold text-primary underline">
                Awareness Hub
              </Link>{" "}
              for full case studies, conversation starters and sources.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
