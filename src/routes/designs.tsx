import { createFileRoute } from "@tanstack/react-router";
import { RelatedResources } from "@/components/resources/RelatedResources";
import { Download, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { DESIGNS } from "@/data/designs";
import { designLink } from "@/lib/links";

export const Route = createFileRoute("/designs")({
  head: () => ({
    meta: [
      { title: "Designs & Printables — HLTYBeings family kit" },
      {
        name: "description",
        content:
          "Beautifully designed printables for your fridge, bedroom door and lock screen. Routine charts, family agreements, reward stickers and more.",
      },
      { property: "og:title", content: "Designs & Printables — HLTYBeings" },
      {
        property: "og:description",
        content:
          "Download printable PDFs and wallpapers families use to build healthy tech habits at home.",
      },
    ],
  }),
  component: DesignsPage,
});

const TONE: Record<string, { card: string; chip: string }> = {
  primary: { card: "from-primary-soft to-sky/30 border-primary/30", chip: "bg-primary text-primary-foreground" },
  mint: { card: "from-mint/60 to-card border-mint-foreground/30", chip: "bg-mint-foreground text-card" },
  sun: { card: "from-sun/70 to-card border-sun-foreground/30", chip: "bg-sun-foreground text-card" },
  berry: { card: "from-berry/15 to-card border-berry/30", chip: "bg-berry text-primary-foreground" },
  sky: { card: "from-sky/50 to-card border-sky-foreground/30", chip: "bg-sky-foreground text-card" },
};

function DesignsPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <SectionHeading
            eyebrow="Designs"
            eyebrowTone="sun"
            title={<>Print it. Stick it. <span className="text-brand-gradient">Use it.</span></>}
            description="Beautifully designed printables and wallpapers your whole family will actually want on the wall."
          />
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGNS.map((d, i) => {
              const t = TONE[d.tone];
              return (
                <Reveal key={d.id} delay={(i % 3) * 60}>
                  <article className={`group flex h-full flex-col rounded-3xl border-2 bg-gradient-to-br ${t.card} p-6 shadow-pop transition-all hover:-translate-y-1`}>
                    <div className="flex items-start justify-between">
                      <span className="text-5xl drop-shadow-sm transition-transform group-hover:rotate-[-6deg] group-hover:scale-110">
                        {d.emoji}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${t.chip}`}>
                        {d.format}{d.pages ? ` · ${d.pages}p` : ""}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-foreground">{d.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/80">{d.description}</p>
                    <p className="mt-3 text-xs font-semibold text-foreground/60">For {d.ages}</p>

                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                      <a
                        href={d.href}
                        download
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-card px-3 py-2 text-xs font-bold text-foreground shadow-sm transition hover:-translate-y-0.5"
                      >
                        <Download className="size-3.5" /> Download
                      </a>
                      <a
                        href={designLink(d.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition hover:-translate-y-0.5"
                      >
                        <MessageCircle className="size-3.5" /> WhatsApp
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">
              Want the whole printable kit zipped up?
            </p>
            <WhatsAppButton label="Request the full kit" />
          </div>
        </div>
      </section>
      <RelatedResources route="/designs" />
    </div>
  );
}
