import { createFileRoute } from "@tanstack/react-router";
import { RelatedResources } from "@/components/resources/RelatedResources";
import { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Playcard } from "@/components/site/Playcard";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { DECKS, PLAYCARDS, type DeckId } from "@/data/playcards";

export const Route = createFileRoute("/playcards")({
  head: () => ({
    meta: [
      { title: "Playcards — HLTYBeings habit decks for kids & parents" },
      {
        name: "description",
        content:
          "Tap-to-flip habit cards across 4 decks: gaming reset, screen-free hour, family challenges and mood check-ins. Send any card to WhatsApp.",
      },
      { property: "og:title", content: "Playcards — HLTYBeings habit decks" },
      {
        property: "og:description",
        content:
          "Fun, flippable cards parents and kids can do tonight — gaming reset, screen-free hour and more.",
      },
    ],
  }),
  component: PlaycardsPage,
});

const TONE_PILL: Record<string, string> = {
  primary: "bg-primary-soft text-primary",
  mint: "bg-mint text-mint-foreground",
  sun: "bg-sun text-sun-foreground",
  berry: "bg-berry/15 text-berry",
};

function PlaycardsPage() {
  const [deck, setDeck] = useState<DeckId | "all">("all");
  const [seed, setSeed] = useState(0);

  const visible = useMemo(() => {
    const list = deck === "all" ? PLAYCARDS : PLAYCARDS.filter((c) => c.deck === deck);
    if (seed === 0) return list;
    // Deterministic shuffle by seed
    return [...list].sort((a, b) => {
      const ha = (a.id.charCodeAt(2) * (seed + 7)) % 97;
      const hb = (b.id.charCodeAt(2) * (seed + 7)) % 97;
      return ha - hb;
    });
  }, [deck, seed]);

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <SectionHeading
            eyebrow="Playcards"
            eyebrowTone="primary"
            title={<>Tap. Flip. <span className="text-brand-gradient">Try it tonight.</span></>}
            description="Bite-sized habits parents and kids do together. Tap any card to see why it works — and send it to WhatsApp."
          />

          {/* Deck filter */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setDeck("all")}
              className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition-all ${
                deck === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/50"
              }`}
            >
              All decks ({PLAYCARDS.length})
            </button>
            {DECKS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDeck(d.id)}
                className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition-all ${
                  deck === d.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : `border-border bg-card text-foreground hover:border-primary/50`
                }`}
              >
                <span className="mr-1">{d.emoji}</span> {d.name}
              </button>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSeed((s) => s + 1)}
              className="ml-2 gap-1.5 rounded-full border-2 font-semibold"
            >
              <Shuffle className="size-3.5" /> Shuffle
            </Button>
          </div>

          {/* Deck legend */}
          {deck !== "all" && (
            <div className="mt-6 flex justify-center">
              <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${TONE_PILL[DECKS.find((d) => d.id === deck)?.tone ?? "primary"]}`}>
                {DECKS.find((d) => d.id === deck)?.tagline}
              </div>
            </div>
          )}
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((card, i) => (
              <Reveal key={card.id} delay={(i % 6) * 50}>
                <Playcard card={card} />
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">Want a deck delivered every morning?</p>
            <WhatsAppButton label="Get cards on WhatsApp" />
          </div>
        </div>
      </section>
      <RelatedResources route="/playcards" />
    </div>
  );
}
