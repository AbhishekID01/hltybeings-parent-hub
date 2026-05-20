import { createFileRoute } from "@tanstack/react-router";
import { resetChallenge } from "@/data/hubs/reset-challenge";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/reset-challenge")({
  head: () => ({
    meta: [
      { title: "7-Day Reset Challenge — HLTYBeings" },
      {
        name: "description",
        content: "A 7-day, structured family challenge to reduce screen time and rebuild healthy habits — one calm day at a time.",
      },
      { property: "og:title", content: "7-Day Reset Challenge" },
      {
        property: "og:description",
        content: "Day-by-day plan with morning, afternoon and evening actions.",
      },
    ],
  }),
  component: ResetPage,
});

function ResetPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-sun/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="7-Day Reset"
            eyebrowTone="sun"
            title={<>One steady week to <span className="text-primary">reset the house</span></>}
            description="Not a detox. Not a punishment. Seven small days that compound — designed for real families."
          />
          <div className="mt-6 flex justify-center">
            <WhatsAppButton size="sm" label="Start the challenge on WhatsApp" />
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6">
          {resetChallenge.map((d) => (
            <article key={d.day} className="rounded-3xl border-2 border-border/60 bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground">
                  {d.day}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Day {d.day}</p>
                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">{d.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm font-semibold text-primary">{d.focus}</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <Block label="Morning" body={d.morning} />
                <Block label="Afternoon" body={d.afternoon} />
                <Block label="Evening" body={d.evening} />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-berry/10 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-berry">Science</p>
                  <p className="mt-1 text-sm text-foreground">{d.scienceWhy}</p>
                </div>
                <div className="rounded-2xl bg-mint/30 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-mint-foreground">Parent note</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{d.parentNote}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm text-foreground">{body}</p>
    </div>
  );
}
