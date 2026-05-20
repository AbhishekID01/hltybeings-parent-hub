import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { activities, SYSTEMS, type BioSystem, type AgeBand } from "@/data/hubs/activities";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Screen-Free Activities — HLTYBeings" },
      {
        name: "description",
        content:
          "50+ screen-free activities mapped to biological systems — vagal tone, sleep, dopamine, nutrition, movement. Filter by age and system.",
      },
      { property: "og:title", content: "Screen-Free Activities — HLTYBeings" },
      {
        property: "og:description",
        content: "Practical, science-backed activities to replace screen time across every age.",
      },
    ],
  }),
  component: ActivitiesPage,
});

const AGE_BANDS: AgeBand[] = ["3-6", "7-10", "11-13", "14-17"];

function ActivitiesPage() {
  const [system, setSystem] = useState<BioSystem | "all">("all");
  const [age, setAge] = useState<AgeBand | "all">("all");

  const filtered = useMemo(() => {
    return activities.filter((a) => {
      const sysOk = system === "all" || a.system === system;
      const ageOk = age === "all" || a.ageBands.includes(age);
      return sysOk && ageOk;
    });
  }, [system, age]);

  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-mint/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Activities Hub"
            eyebrowTone="mint"
            title={<>Screen-free play for every <span className="text-primary">biological system</span></>}
            description="Activities are mapped to the system they regulate — sleep, dopamine, vagal tone, gut, movement. Pick one and start today."
          />
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Age</span>
            <Pill active={age === "all"} onClick={() => setAge("all")}>All ages</Pill>
            {AGE_BANDS.map((a) => (
              <Pill key={a} active={age === a} onClick={() => setAge(a)}>{a}</Pill>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">System</span>
            <Pill active={system === "all"} onClick={() => setSystem("all")}>All systems</Pill>
            {SYSTEMS.map((s) => (
              <Pill key={s} active={system === s} onClick={() => setSystem(s)}>{s}</Pill>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <article
                key={a.id}
                className="rounded-3xl border-2 border-border/60 bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-mint px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-mint-foreground">
                    {a.system}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">{a.duration}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">Why:</strong> {a.why}</p>
                <p className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">How:</strong> {a.how}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {a.ageBands.map((b) => (
                    <span key={b} className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
                      {b}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-8 text-center text-sm text-muted-foreground">No activities match those filters yet.</p>
          )}

          <div className="mt-12 rounded-3xl border-2 border-primary/20 bg-primary-soft/40 p-6 text-center">
            <p className="font-display text-lg font-bold text-foreground">Want a daily activity sent on WhatsApp?</p>
            <p className="mt-1 text-sm text-muted-foreground">One activity, one nudge, every morning.</p>
            <div className="mt-4 inline-flex">
              <WhatsAppButton size="sm" label="Get daily activity" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "bg-muted/50 text-muted-foreground hover:bg-accent/60 hover:text-foreground",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
