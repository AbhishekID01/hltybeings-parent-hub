import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ChallengeCard } from "@/components/awareness/ChallengeCard";
import { ChallengeDetailSheet } from "@/components/awareness/ChallengeDetailSheet";
import { challenges, searchChallenges, type Challenge } from "@/data/awareness";
import { Reveal } from "@/components/site/Reveal";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/awareness/challenges")({
  head: () => ({
    meta: [
      { title: "Viral Challenge Encyclopedia | HLTYBeings Awareness" },
      {
        name: "description",
        content:
          "20 dangerous viral challenges with risk level, warning signs, emergency action and conversation starters for parents.",
      },
      { property: "og:title", content: "Challenge Encyclopedia — HLTYBeings" },
      {
        property: "og:description",
        content: "Searchable, parent-friendly database of viral challenges. Risk levels, warning signs, emergency action.",
      },
    ],
  }),
  component: ChallengesPage,
});

const CATEGORIES = Array.from(new Set(challenges.map((c) => c.category).filter(Boolean))) as string[];
const RISKS = [5, 4, 3, 2, 1] as const;

function ChallengesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [risk, setRisk] = useState<number | null>(null);
  const [active, setActive] = useState<Challenge | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = searchChallenges(q);
    if (cat) list = list.filter((c) => c.category === cat);
    if (risk) list = list.filter((c) => c.risk === risk);
    return list;
  }, [q, cat, risk]);

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Challenge <span className="text-brand-gradient">encyclopedia</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Tap any card to see warning signs, emergency action, and the exact words to start a talk.
          </p>
        </Reveal>

        <div className="mt-8 space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, hashtag, what kids search…"
              className="h-12 rounded-2xl border-2 pl-10 text-sm"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <FilterPill active={!cat && !risk} onClick={() => { setCat(null); setRisk(null); }}>
              All
            </FilterPill>
            {RISKS.map((r) => (
              <FilterPill key={r} active={risk === r} onClick={() => setRisk(risk === r ? null : r)}>
                Risk {r}
              </FilterPill>
            ))}
            {CATEGORIES.map((c) => (
              <FilterPill key={c} active={cat === c} onClick={() => setCat(cat === c ? null : c)}>
                {c}
              </FilterPill>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "challenge" : "challenges"}
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <ChallengeCard
              key={c.id}
              challenge={c}
              onClick={() => {
                setActive(c);
                setOpen(true);
              }}
            />
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full rounded-2xl bg-muted/50 p-8 text-center text-sm text-muted-foreground">
              No matches. Try another search or clear filters.
            </p>
          )}
        </div>
      </div>

      <ChallengeDetailSheet challenge={active} open={open} onOpenChange={setOpen} />
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full border-2 px-3.5 py-1 text-xs font-bold transition-all",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-sm"
          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
