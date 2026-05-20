import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { LevelChip } from "@/components/awareness/RiskBadge";
import { ageRiskMap, AGE_BRACKETS, type AgeBracket } from "@/data/awareness";

export const Route = createFileRoute("/awareness/age-map")({
  head: () => ({
    meta: [
      { title: "Age Risk Map — What peaks when | HLTYBeings" },
      {
        name: "description",
        content:
          "Visual risk grid for ages 3-20. See which challenges and dangers peak at each age bracket.",
      },
      { property: "og:title", content: "Age Risk Map — HLTYBeings" },
      {
        property: "og:description",
        content: "Color-coded risk grid: which dangers peak at which age, from 3-7 to 17-20.",
      },
    ],
  }),
  component: AgeMapPage,
});

function AgeMapPage() {
  const [age, setAge] = useState<AgeBracket | "all">("all");

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Age <span className="text-brand-gradient">risk map</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Pick your child's age — see what peaks and what's still low.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          <FilterPill active={age === "all"} onClick={() => setAge("all")}>
            Full grid
          </FilterPill>
          {AGE_BRACKETS.map((b) => (
            <FilterPill key={b} active={age === b} onClick={() => setAge(b)}>
              Ages {b}
            </FilterPill>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="font-bold uppercase tracking-wider">Legend:</span>
          <span className="inline-flex items-center gap-1.5"><LevelChip level="L" /> Low</span>
          <span className="inline-flex items-center gap-1.5"><LevelChip level="M" /> Medium</span>
          <span className="inline-flex items-center gap-1.5"><LevelChip level="H" /> High</span>
          <span className="inline-flex items-center gap-1.5"><LevelChip level="P" /> Peak</span>
        </div>

        <div className="mt-8 space-y-10">
          {ageRiskMap.map((group) => {
            const items =
              age === "all"
                ? group.items
                : group.items.filter((i) => {
                    const lvl = i.risks[age];
                    return lvl && lvl !== "-";
                  });
            if (items.length === 0) return null;
            return (
              <section key={group.group}>
                <h2 className="font-display text-xl font-bold text-foreground">{group.group}</h2>
                {age === "all" ? (
                  <div className="mt-4 overflow-x-auto rounded-3xl border-2 border-border/60 bg-card shadow-pop">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b-2 border-border/60 bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                          <th className="p-3">Item</th>
                          {AGE_BRACKETS.map((b) => (
                            <th key={b} className="p-3 text-center">{b}</th>
                          ))}
                          <th className="p-3 hidden lg:table-cell">Note</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((it) => (
                          <tr key={it.name} className="border-b border-border/30 last:border-0">
                            <td className="p-3 font-semibold text-foreground">{it.name}</td>
                            {AGE_BRACKETS.map((b) => (
                              <td key={b} className="p-3 text-center">
                                <LevelChip level={it.risks[b]} />
                              </td>
                            ))}
                            <td className="hidden p-3 text-xs text-muted-foreground lg:table-cell">
                              {it.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items
                      .sort((a, b) => {
                        const order = { P: 0, H: 1, M: 2, L: 3, "-": 4 };
                        return (order[a.risks[age]] ?? 4) - (order[b.risks[age]] ?? 4);
                      })
                      .map((it) => (
                        <div
                          key={it.name}
                          className="flex flex-col gap-2 rounded-2xl border-2 border-border/60 bg-card p-4 shadow-pop"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-bold text-foreground">{it.name}</p>
                            <LevelChip level={it.risks[age]} />
                          </div>
                          {it.note && (
                            <p className="text-xs leading-relaxed text-muted-foreground">{it.note}</p>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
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
