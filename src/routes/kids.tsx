import { createFileRoute } from "@tanstack/react-router";
import { kidChapters } from "@/data/hubs/kids-chapters";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/kids")({
  head: () => ({
    meta: [
      { title: "Read With Your Child — Kids Section | HLTYBeings" },
      {
        name: "description",
        content: "Six kid-friendly chapters explaining screens, dopamine, sleep and online safety in language children understand.",
      },
      { property: "og:title", content: "Read With Your Child — HLTYBeings" },
      {
        property: "og:description",
        content: "Sit beside your child and read these together. The why, in their words.",
      },
    ],
  }),
  component: KidsPage,
});

function KidsPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-sun/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Read With Your Child"
            eyebrowTone="sun"
            title={<>Six chapters to read <span className="text-primary">together</span></>}
            description="Sit beside them. Read aloud. Pause for the questions. This is the conversation, not a lecture."
          />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          {kidChapters.map((c) => (
            <article key={c.id} className="rounded-3xl border-2 border-border/60 bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-sun text-lg font-bold text-sun-foreground">
                  {c.number}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{c.ageHint}</p>
                  <h3 className="font-display text-2xl font-bold leading-tight text-foreground">{c.title}</h3>
                </div>
              </div>

              <p className="mt-4 text-base font-semibold text-primary">{c.bigIdea}</p>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-foreground">{c.story}</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-mint/30 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-mint-foreground">Try this</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{c.tryThis}</p>
                </div>
                <div className="rounded-2xl bg-sky/30 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-foreground">Parent prompt</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{c.parentPrompt}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
