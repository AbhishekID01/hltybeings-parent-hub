import { createFileRoute } from "@tanstack/react-router";
import { parentTips } from "@/data/hubs/parent-tips";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/parent-tips")({
  head: () => ({
    meta: [
      { title: "Parent Tips — Word-for-word scripts | HLTYBeings" },
      {
        name: "description",
        content:
          "Calm, word-for-word scripts for screen requests, meltdowns, bedtime, homework and tough conversations.",
      },
      { property: "og:title", content: "Parent Tips — Word-for-word scripts" },
      {
        property: "og:description",
        content: "What to say (and what NOT to say) in everyday parenting moments around screens.",
      },
    ],
  }),
  component: ParentTipsPage,
});

function ParentTipsPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-sky/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Parent Tips"
            eyebrowTone="sky"
            title={<>The exact words for the <span className="text-primary">hard moments</span></>}
            description="No theory — just the steady sentence to use when your child is melting down, demanding more screen time, or refusing bed."
          />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          {parentTips.map((t) => (
            <article key={t.id} className="rounded-3xl border-2 border-border/60 bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-sky px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-foreground">
                  {t.category}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {t.ageBands.map((b) => (
                    <span key={b} className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">{t.situation}</h3>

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
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
