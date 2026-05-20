import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toughTopics } from "@/data/hubs/tough-topics";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/tough-topics")({
  head: () => ({
    meta: [
      { title: "Tough Topics — What to say when your child says… | HLTYBeings" },
      {
        name: "description",
        content:
          "Word-for-word parent scripts for the hardest sentences kids say — identity, death, money, body, fear, family.",
      },
      { property: "og:title", content: "Tough Topics — HLTYBeings" },
      {
        property: "og:description",
        content: "The exact sentence to say (and what NOT to say) in parenting's hardest moments.",
      },
    ],
  }),
  component: ToughTopicsPage,
});

const CATS = [
  "All",
  "Identity",
  "Loss & death",
  "Family",
  "Money",
  "Failure",
  "Body & puberty",
  "News & fear",
] as const;

function ToughTopicsPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");

  const list = useMemo(
    () => (cat === "All" ? toughTopics : toughTopics.filter((t) => t.category === cat)),
    [cat],
  );

  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-berry/10 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Tough Topics"
            eyebrowTone="berry"
            title={<>What to say when your child says <span className="text-primary">the hard thing</span></>}
            description="The first sentence out of your mouth is the one they remember. Here's the steady version — no script, no perfect parent, just the right place to start."
          />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={[
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  cat === c
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/50 text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                ].join(" ")}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {list.map((t) => (
              <article key={t.id} className="rounded-3xl border-2 border-border/60 bg-card p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-berry/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-berry">
                    {t.category}
                  </span>
                  <span className="rounded-full bg-muted/60 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                    {t.ageHint}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground">
                  "{t.childSays}"
                </h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border-2 border-destructive/30 bg-destructive/5 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-destructive">Don't say</p>
                    <p className="mt-2 text-sm italic text-foreground">"{t.dontSay}"</p>
                  </div>
                  <div className="rounded-2xl border-2 border-mint/60 bg-mint/30 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-mint-foreground">Say steadily</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">"{t.saySteadily}"</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                  <strong className="text-foreground">Why it works:</strong> {t.why}
                </p>
                <p className="mt-2 rounded-2xl bg-sky/30 p-3 text-sm font-semibold text-foreground">
                  💬 Keep the door open: <span className="font-normal italic">"{t.followUp}"</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
