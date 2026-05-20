import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { lifeSkills, AGE_BANDS, type AgeBand } from "@/data/hubs/life-skills";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Printer, Check } from "lucide-react";

export const Route = createFileRoute("/life-skills")({
  head: () => ({
    meta: [
      { title: "Life Skills Checklist by Age — HLTYBeings" },
      {
        name: "description",
        content:
          "The life skills every parent should teach, organised by age band 2–15. Tick each one off — saved to your device. Printable.",
      },
      { property: "og:title", content: "Life Skills Checklist by Age — HLTYBeings" },
      {
        property: "og:description",
        content: "30+ skills, what to teach, what to say, why it matters now.",
      },
    ],
  }),
  component: LifeSkillsPage,
});

const STORAGE_KEY = "hlty.lifeSkills.v1";

function LifeSkillsPage() {
  const [band, setBand] = useState<AgeBand | "all">("all");
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // ignore
    }
  }, [done]);

  const filtered = useMemo(
    () => (band === "all" ? lifeSkills : lifeSkills.filter((s) => s.band === band)),
    [band],
  );

  const completed = filtered.filter((s) => done[s.id]).length;

  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-mint/30 py-12 print:hidden sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Life Skills"
            eyebrowTone="mint"
            title={<>The checklist <span className="text-primary">every parent needs</span></>}
            description="What to teach, the exact words to say, and why it matters NOW. Tick as you go — saved to your device."
          />
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 print:hidden sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setBand("all")}
                className={pill(band === "all")}
              >
                All ages
              </button>
              {AGE_BANDS.map((b) => (
                <button key={b} onClick={() => setBand(b)} className={pill(band === b)}>
                  {b} yrs
                </button>
              ))}
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-bold text-background transition-opacity hover:opacity-90"
            >
              <Printer className="size-4" /> Print my checklist
            </button>
          </div>

          <p className="mt-4 text-xs font-semibold text-muted-foreground print:hidden">
            {completed} of {filtered.length} ticked
          </p>

          <div className="mt-6 space-y-3">
            {filtered.map((s) => {
              const isDone = !!done[s.id];
              return (
                <article
                  key={s.id}
                  className={[
                    "rounded-2xl border-2 bg-card p-5 transition-colors",
                    isDone ? "border-mint bg-mint/15" : "border-border/60",
                  ].join(" ")}
                >
                  <label className="flex cursor-pointer items-start gap-4">
                    <button
                      type="button"
                      onClick={() => setDone((d) => ({ ...d, [s.id]: !d[s.id] }))}
                      aria-pressed={isDone}
                      aria-label={isDone ? `Mark ${s.skill} as not done` : `Mark ${s.skill} as done`}
                      className={[
                        "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border-2 transition-colors",
                        isDone ? "border-mint bg-mint text-mint-foreground" : "border-muted-foreground/40 bg-background",
                      ].join(" ")}
                    >
                      {isDone && <Check className="size-4" />}
                    </button>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className={["font-display text-lg font-bold leading-tight", isDone ? "text-muted-foreground line-through" : "text-foreground"].join(" ")}>
                          {s.skill}
                        </h3>
                        <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
                          {s.band} yrs
                        </span>
                        <span className="rounded-full bg-muted/60 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                          {s.category}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">What:</strong> {s.what}</p>
                      <p className="mt-1 text-sm text-muted-foreground"><strong className="text-foreground">Say:</strong> "{s.sayThis}"</p>
                      <p className="mt-1 text-sm text-muted-foreground"><strong className="text-foreground">Why now:</strong> {s.whyNow}</p>
                    </div>
                  </label>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function pill(active: boolean) {
  return [
    "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
    active
      ? "bg-primary text-primary-foreground shadow-sm"
      : "bg-muted/50 text-muted-foreground hover:bg-accent/60 hover:text-foreground",
  ].join(" ");
}
