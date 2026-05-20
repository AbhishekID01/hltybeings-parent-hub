import { useState } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import type { Playcard as PlaycardType } from "@/data/playcards";
import { playcardLink } from "@/lib/links";

const TONES: Record<string, { face: string; back: string }> = {
  "gaming-reset": {
    face: "from-primary-soft to-sky/40 border-primary/30",
    back: "from-primary to-berry text-primary-foreground",
  },
  "screen-free-hour": {
    face: "from-mint/60 to-sky/40 border-mint-foreground/20",
    back: "from-mint-foreground to-mint text-card",
  },
  "family-challenges": {
    face: "from-sun/70 to-card border-sun-foreground/30",
    back: "from-sun-foreground to-sun text-card",
  },
  "mood-checkins": {
    face: "from-berry/15 to-card border-berry/30",
    back: "from-berry to-primary text-primary-foreground",
  },
};

export function Playcard({ card }: { card: PlaycardType }) {
  const [flipped, setFlipped] = useState(false);
  const tone = TONES[card.deck] ?? TONES["gaming-reset"];

  return (
    <div className="group [perspective:1200px]">
      <div
        className={`relative h-72 w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <button
          type="button"
          onClick={() => setFlipped(true)}
          className={`absolute inset-0 flex h-full w-full flex-col rounded-3xl border-2 bg-gradient-to-br ${tone.face} p-5 text-left shadow-pop transition-transform [backface-visibility:hidden] hover:-translate-y-1`}
          aria-label={`Reveal why: ${card.title}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-4xl">{card.emoji}</span>
            <div className="flex flex-col items-end gap-1">
              <span className="rounded-full bg-card/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground/70">
                Age {card.age}
              </span>
              <span className="flex gap-0.5" aria-label={`Difficulty ${card.difficulty} of 3`}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <span
                    key={i}
                    className={`size-1.5 rounded-full ${
                      i < card.difficulty ? "bg-foreground/70" : "bg-foreground/15"
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold leading-tight text-foreground">
            {card.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/80">{card.action}</p>
          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-foreground/70">
            <span>⏱ {card.minutes} min</span>
            <span className="inline-flex items-center gap-1">
              Why it works <Sparkles className="size-3" />
            </span>
          </div>
        </button>

        {/* Back */}
        <button
          type="button"
          onClick={() => setFlipped(false)}
          className={`absolute inset-0 flex h-full w-full flex-col rounded-3xl bg-gradient-to-br ${tone.back} p-5 text-left shadow-pop [backface-visibility:hidden] [transform:rotateY(180deg)]`}
          aria-label={`Hide why: ${card.title}`}
        >
          <span className="text-2xl">💡</span>
          <h4 className="mt-2 font-display text-lg font-bold leading-tight">Why it works</h4>
          <p className="mt-2 flex-1 text-sm leading-relaxed opacity-95">{card.why}</p>
          <a
            href={playcardLink(card.id)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-card/95 px-4 py-2 text-sm font-bold text-foreground transition hover:-translate-y-0.5"
          >
            Send to WhatsApp <ExternalLink className="size-3.5" />
          </a>
        </button>
      </div>
    </div>
  );
}
