import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { jokes, type Joke } from "@/data/hubs/kids-jokes";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Heart, Shuffle } from "lucide-react";

export const Route = createFileRoute("/kids-jokes")({
  head: () => ({
    meta: [
      { title: "Silly Kids Jokes — HLTYBeings" },
      {
        name: "description",
        content: "30+ silly, kid-friendly jokes to read aloud. Tap to reveal the punchline. Save your favourites to the family joke jar.",
      },
      { property: "og:title", content: "Silly Kids Jokes — HLTYBeings" },
      {
        property: "og:description",
        content: "Read-aloud jokes for the dinner table. Tap to reveal each punchline.",
      },
    ],
  }),
  component: JokesPage,
});

const STORAGE_KEY = "hlty.jokeJar.v1";
const CATS = ["All", "Animals", "School", "Food", "Space", "Knock-knock", "Why-did"] as const;

function JokesPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [jar, setJar] = useState<Record<string, boolean>>({});
  const [highlight, setHighlight] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setJar(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(jar));
    } catch {
      // ignore
    }
  }, [jar]);

  const list = useMemo(
    () => (cat === "All" ? jokes : jokes.filter((j) => j.category === cat)),
    [cat],
  );

  function pickRandom() {
    const pool = list.length ? list : jokes;
    const j = pool[Math.floor(Math.random() * pool.length)];
    setRevealed((r) => ({ ...r, [j.id]: true }));
    setHighlight(j.id);
    setTimeout(() => {
      const el = document.getElementById(`joke-${j.id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  }

  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-sun/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Joke Jar"
            eyebrowTone="sun"
            title={<>Silly jokes to <span className="text-primary">read aloud</span></>}
            description="Tap a joke to reveal the punchline. Save the best ones to your family joke jar."
          />
          <div className="mt-6 flex justify-center">
            <button
              onClick={pickRandom}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition-transform hover:scale-105"
            >
              <Shuffle className="size-4" /> Random joke
            </button>
          </div>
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

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {list.map((j) => (
              <JokeCard
                key={j.id}
                joke={j}
                revealed={!!revealed[j.id]}
                onReveal={() => setRevealed((r) => ({ ...r, [j.id]: !r[j.id] }))}
                inJar={!!jar[j.id]}
                onJar={() => setJar((s) => ({ ...s, [j.id]: !s[j.id] }))}
                highlighted={highlight === j.id}
              />
            ))}
          </div>

          {Object.values(jar).some(Boolean) && (
            <div className="mt-12 rounded-3xl border-2 border-sun/60 bg-sun/20 p-6">
              <p className="font-display text-lg font-bold text-foreground">
                🫙 Your family joke jar ({Object.values(jar).filter(Boolean).length})
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Saved on this device. Pull one out at the dinner table.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function JokeCard({
  joke,
  revealed,
  onReveal,
  inJar,
  onJar,
  highlighted,
}: {
  joke: Joke;
  revealed: boolean;
  onReveal: () => void;
  inJar: boolean;
  onJar: () => void;
  highlighted: boolean;
}) {
  return (
    <article
      id={`joke-${joke.id}`}
      className={[
        "rounded-3xl border-2 bg-card p-5 shadow-sm transition-all",
        highlighted ? "border-primary ring-4 ring-primary/20" : "border-border/60",
      ].join(" ")}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-sun px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sun-foreground">
          {joke.category}
        </span>
        <button
          onClick={onJar}
          aria-pressed={inJar}
          aria-label={inJar ? "Remove from joke jar" : "Add to joke jar"}
          className={[
            "grid size-8 place-items-center rounded-full transition-colors",
            inJar ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground hover:bg-accent/60",
          ].join(" ")}
        >
          <Heart className={["size-4", inJar ? "fill-current" : ""].join(" ")} />
        </button>
      </div>

      <p className="mt-3 text-base font-semibold leading-relaxed text-foreground">{joke.setup}</p>

      <button
        onClick={onReveal}
        className={[
          "mt-3 block w-full rounded-2xl px-4 py-3 text-left text-sm transition-colors",
          revealed
            ? "bg-mint/30 text-foreground"
            : "bg-muted/40 text-muted-foreground hover:bg-muted/60",
        ].join(" ")}
      >
        {revealed ? (
          <span className="font-bold">{joke.punchline} 😄</span>
        ) : (
          <span className="italic">Tap to reveal punchline…</span>
        )}
      </button>
    </article>
  );
}
