import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { NineTileCard } from "@/components/brain-chemistry/NineTileCard";
import { brainChemistry } from "@/data/brain-chemistry";

export const Route = createFileRoute("/brain-chemistry")({
  head: () => ({
    meta: [
      { title: "Brain Chemistry for Parents — HLTYBeings" },
      {
        name: "description",
        content:
          "Dopamine, serotonin, oxytocin & endorphins — explained as 9 tiny actions you can do this week. Plus the brain-rot trilogy: causes, consequences, cures.",
      },
      { property: "og:title", content: "The 4 Happy Chemicals — for parents" },
      {
        property: "og:description",
        content: "5 share-ready 3×3 cards your family can act on tonight.",
      },
    ],
  }),
  component: BrainChemistryPage,
});

function BrainChemistryPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-primary-soft/60 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Brain Chemistry"
            eyebrowTone="primary"
            title={
              <>
                The <span className="text-primary">4 happy chemicals</span> — and the one rot
              </>
            }
            description="Each card gives you 9 tiny actions. Tap a tile to open the full activity, parent script or science behind it."
          />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {brainChemistry.map((c) => (
              <a
                key={c.key}
                href={`#${c.key}`}
                className="rounded-full border border-border/60 bg-card px-3.5 py-1.5 text-xs font-bold text-foreground hover:bg-accent/60"
              >
                {c.chemical}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          {brainChemistry.map((c) => (
            <div key={c.key} id={c.key} className="scroll-mt-24">
              <NineTileCard card={c} />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl px-4 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            Want this delivered as a weekly plan?
          </p>
          <Link
            to="/plans"
            className="mt-3 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow hover:bg-primary/90"
          >
            See the family plans →
          </Link>
        </div>
      </section>
    </div>
  );
}
