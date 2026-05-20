import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ArrowRight, LayoutGrid, ListTree, Compass, X, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { SITE_MAP, type SiteMapItem } from "@/data/site-map";
import { ExploreMindMap } from "@/components/explore/ExploreMindMap";
import { ExploreTree } from "@/components/explore/ExploreTree";
import { useIsMobile } from "@/hooks/use-mobile";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore — Every Section in One Place | HLTYBeings" },
      {
        name: "description",
        content:
          "One unified map of HLTYBeings — find every tool, awareness page, hub and resource from a single, searchable place.",
      },
      { property: "og:title", content: "Explore the whole HLTYBeings site" },
      {
        property: "og:description",
        content:
          "A visual, searchable tree of every page on HLTYBeings — so parents never feel lost in the menus.",
      },
    ],
  }),
  component: ExplorePage,
});

type ViewMode = "map" | "tree" | "list";

function ExplorePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const isMobile = useIsMobile();
  const [view, setView] = useState<ViewMode>("map");

  useEffect(() => {
    if (isMobile && view === "map") setView("tree");
  }, [isMobile]); // eslint-disable-line react-hooks/exhaustive-deps

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return SITE_MAP.map((cat) => {
      const items = cat.items.filter((it) => {
        if (activeCategory !== "all" && cat.id !== activeCategory) return false;
        if (!q) return true;
        return (
          it.label.toLowerCase().includes(q) ||
          it.desc.toLowerCase().includes(q) ||
          cat.label.toLowerCase().includes(q)
        );
      });
      return { ...cat, items };
    }).filter((cat) => cat.items.length > 0);
  }, [q, activeCategory]);

  const totalItems = SITE_MAP.reduce((acc, c) => acc + c.items.length, 0);
  const matchCount = filtered.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-card via-background to-card">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary-soft/40 blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow="Explore Map"
          eyebrowTone="sky"
          title={
            <>
              Every section, in <span className="text-brand-gradient">one place</span>
            </>
          }
          description={`Search, browse or expand the tree to find any of the ${totalItems} pages on HLTYBeings — from one calm home base.`}
        />

        {/* Search + view toggle */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find anything — sleep, jokes, scripts, plans…"
              className="h-12 w-full rounded-full border-2 border-border bg-background pl-11 pr-10 text-sm font-medium text-foreground outline-none transition focus:border-primary"
              aria-label="Search the site map"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="inline-flex shrink-0 rounded-full border-2 border-border bg-background p-1">
            <ViewBtn active={view === "map"} onClick={() => setView("map")} disabled={isMobile}>
              <Sparkles className="size-3.5" /> Mind-map
            </ViewBtn>
            <ViewBtn active={view === "tree"} onClick={() => setView("tree")}>
              <ListTree className="size-3.5" /> Flowchart
            </ViewBtn>
            <ViewBtn active={view === "list"} onClick={() => setView("list")}>
              <LayoutGrid className="size-3.5" /> List
            </ViewBtn>
          </div>
        </div>

        {view === "map" && !isMobile && (
          <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground sm:text-left">
            Hover a hub to peek its pages · click to pin · click again to close
          </p>
        )}

        {/* Category chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          <CategoryChip
            label="All"
            emoji="🌐"
            active={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          />
          {SITE_MAP.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.label.split(" — ")[0]}
              emoji={cat.emoji}
              active={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
            />
          ))}
        </div>

        {q && (
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            {matchCount} {matchCount === 1 ? "match" : "matches"} for “{query}”
          </p>
        )}

        {/* Body */}
        <div className="mt-10">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-border bg-background p-12 text-center">
              <p className="text-lg font-semibold text-foreground">No matches</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different word, or clear the search to see everything.
              </p>
              <Button
                variant="outline"
                className="mt-4 rounded-full"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                }}
              >
                Reset
              </Button>
            </div>
          ) : view === "map" ? (
            <ExploreMindMap categories={filtered} />
          ) : view === "tree" ? (
            <ExploreTree categories={filtered} />
          ) : (
            <CardsView filtered={filtered} />
          )}
        </div>

        {/* Footer hint */}
        <div className="mt-16 flex flex-col items-center gap-3 rounded-3xl border-2 border-border/60 bg-background p-8 text-center">
          <Compass className="size-8 text-primary" />
          <h2 className="font-display text-xl font-bold text-foreground">
            Bookmark this page
          </h2>
          <p className="max-w-lg text-sm text-muted-foreground">
            Whenever the menus feel like a lot, come back here. Everything on HLTYBeings is one tap away.
          </p>
        </div>
      </div>
    </div>
  );
}

function CategoryChip({
  label,
  emoji,
  active,
  onClick,
}: {
  label: string;
  emoji: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-bold transition ${
        active
          ? "border-primary bg-primary-soft text-primary"
          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
      }`}
      aria-pressed={active}
    >
      <span>{emoji}</span>
      {label}
    </button>
  );
}

function ItemCard({ item }: { item: SiteMapItem }) {
  return (
    <Link
      to={item.to}
      className="group flex items-start gap-3 rounded-2xl border-2 border-border/60 bg-background p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-pop"
    >
      <span className="text-2xl leading-none">{item.emoji}</span>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-sm font-bold text-foreground">
            {item.label}
          </span>
          <ArrowRight className="size-4 shrink-0 text-primary opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
      </div>
    </Link>
  );
}

function CardsView({
  filtered,
}: {
  filtered: typeof SITE_MAP;
}) {
  return (
    <div className="space-y-10">
      {filtered.map((cat) => (
        <section key={cat.id}>
          <header className="mb-4 flex items-baseline justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground sm:text-xl">
                <span aria-hidden="true">{cat.emoji}</span> {cat.label}
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{cat.tagline}</p>
            </div>
            <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
              {cat.items.length}
            </span>
          </header>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((it) => (
              <ItemCard key={it.to} item={it} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function ViewBtn({
  active,
  onClick,
  disabled,
  children,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

