import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  Download,
  FileText,
  Gamepad2,
  GraduationCap,
  MessageCircle,
  Microscope,
  Search,
  ShieldAlert,
  Sparkles,
  Video,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { ResourceCard } from "@/components/resources/ResourceCard";
import {
  resources,
  RESOURCE_COUNTS,
  type Resource,
  type ResourceContentType,
  type ResourceTopic,
} from "@/data/resources";
import {
  TECHSAFE_DATABASE,
  type FocusArea,
  type Resource as TSResource,
  type ResourceType as TSResourceType,
} from "@/data/techsafe-database";
import { whatsappLinkFor, WHATSAPP_URL } from "@/lib/links";

type Tab = "bank" | "research";

export const Route = createFileRoute("/library")({
  validateSearch: (s: Record<string, unknown>): { tab?: Tab } => {
    const t = s.tab;
    return t === "research" || t === "bank" ? { tab: t } : {};
  },
  head: () => ({
    meta: [
      { title: "Library — Resources, research & toolkits | HLTYBeings" },
      {
        name: "description",
        content:
          "Browse 70+ ready resources across two libraries: parent action tools (Resource Bank) and curated research (TechSafe). Filter, search and request on WhatsApp.",
      },
      { property: "og:title", content: "The HLTYBeings Library" },
      {
        property: "og:description",
        content:
          "Resource Bank + TechSafe research, in one searchable library. Built for Indian families.",
      },
    ],
  }),
  component: LibraryPage,
});

const TOPICS: ("All" | ResourceTopic)[] = ["All", "Gaming", "Misuse of Tech"];

const CONTENT_TYPES: ("All" | ResourceContentType)[] = [
  "All",
  "Hook Reel",
  "Quick Fix",
  "Action Card",
  "Checklist",
  "PDF Guide",
  "Video Course",
  "Interactive Tool",
  "Parent Script",
  "Research Article",
  "Research Video",
  "Podcast",
  "Visual",
  "Visual / Reel",
  "Educational",
  "Relatable",
  "Hook",
];

function LibraryPage() {
  const search = Route.useSearch();
  const [tab, setTab] = useState<Tab>(search.tab ?? "bank");
  useEffect(() => {
    if (search.tab && search.tab !== tab) setTab(search.tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.tab]);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[8%] top-12 size-14 blob-2 bg-sky/70 animate-float" />
          <div className="absolute right-[10%] top-24 size-12 blob-3 bg-berry/40 animate-float-slow" />
          <div className="absolute bottom-10 left-1/3 size-10 blob-1 bg-mint/60 animate-float" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Library"
            eyebrowTone="primary"
            title={
              <>
                One <span className="text-brand-gradient">searchable library</span> for everything
              </>
            }
            description="The Resource Bank (parent action tools) and TechSafe (curated research) — both, in one place."
          />

          {/* TABS */}
          <div className="mt-8 inline-flex rounded-full border-2 border-border/60 bg-card p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setTab("bank")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                tab === "bank"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Resource Bank ({RESOURCE_COUNTS.total}+)
            </button>
            <button
              type="button"
              onClick={() => setTab("research")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                tab === "research"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Research & Toolkits ({TECHSAFE_DATABASE.resources.length})
            </button>
          </div>
        </div>
      </section>

      {tab === "bank" ? <ResourceBankTab /> : <ResearchTab />}

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            Looking for a specific topic and can't find it?{" "}
            <Link to="/contact" className="font-bold text-primary hover:underline">Tell us</Link> — we add new resources every month.
          </p>
        </div>
      </section>
    </div>
  );
}

// =============================================================
// Tab 1 — Resource Bank
// =============================================================
function ResourceBankTab() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<"All" | ResourceTopic>("All");
  const [type, setType] = useState<"All" | ResourceContentType>("All");

  const filtered = useMemo<Resource[]>(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (topic !== "All" && r.topic !== topic) return false;
      if (type !== "All" && r.contentType !== type) return false;
      if (!q) return true;
      return [r.hook, r.idea, r.slug, r.id, r.resourceLabel]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, topic, type]);

  const stats = [
    { label: "Hook reels", value: RESOURCE_COUNTS.hookReels },
    { label: "Quick fixes", value: RESOURCE_COUNTS.quickFixes },
    { label: "Action cards", value: RESOURCE_COUNTS.actionCards },
    { label: "Checklists", value: RESOURCE_COUNTS.checklists },
    { label: "Interactive", value: RESOURCE_COUNTS.interactive },
    { label: "Research", value: RESOURCE_COUNTS.research },
  ];

  return (
    <>
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border-2 border-border/60 bg-background p-3 text-center shadow-sm">
                <p className="font-display text-xl font-bold text-foreground">{s.value}</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-y border-border/60 bg-card/90 backdrop-blur supports-[backdrop-filter]:bg-card/70">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by hook, idea, slug…"
                className="rounded-full border-border/70 pl-9"
                aria-label="Search resources"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => {
                const active = topic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      active ? "bg-foreground text-background shadow-sm" : "bg-muted text-foreground hover:bg-muted/70"
                    }`}
                  >
                    {t}
                    {t !== "All" && (
                      <span className="ml-1.5 opacity-70">
                        ({t === "Gaming" ? RESOURCE_COUNTS.gaming : RESOURCE_COUNTS.techMisuse})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CONTENT_TYPES.map((t) => {
                const active = type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                      active ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mb-6 flex items-baseline justify-between">
            <p className="text-sm font-semibold text-muted-foreground">
              Showing <span className="text-foreground">{filtered.length}</span> of {RESOURCE_COUNTS.total} resources
            </p>
            {(topic !== "All" || type !== "All" || query) && (
              <button
                type="button"
                onClick={() => { setQuery(""); setTopic("All"); setType("All"); }}
                className="text-xs font-bold uppercase tracking-wider text-primary hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <Reveal>
              <div className="rounded-3xl border-2 border-dashed border-border/60 bg-muted/30 p-12 text-center">
                <Sparkles className="mx-auto size-8 text-muted-foreground/60" />
                <p className="mt-3 font-display text-xl font-bold text-foreground">No resources match those filters</p>
                <p className="mt-2 text-sm text-muted-foreground">Try removing a filter, or request a custom resource on WhatsApp.</p>
                <div className="mt-6 flex justify-center"><WhatsAppButton label="Request a resource" /></div>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r, i) => (
                <Reveal key={r.id} delay={Math.min(i * 30, 240)}>
                  <ResourceCard resource={r} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">Want a resource sent straight to your phone?</p>
            <WhatsAppButton label="Get resources on WhatsApp" />
          </div>
        </div>
      </section>
    </>
  );
}

// =============================================================
// Tab 2 — TechSafe Research & Toolkits
// =============================================================

const TYPE_ICON: Record<TSResourceType, typeof BookOpen> = {
  Article: FileText,
  Guide: BookOpen,
  Toolkit: Wrench,
  Research: Microscope,
  Video: Video,
  Workshop: GraduationCap,
};

const TYPE_TONE: Record<TSResourceType, string> = {
  Article: "bg-sky text-sky-foreground",
  Guide: "bg-primary text-primary-foreground",
  Toolkit: "bg-mint text-mint-foreground",
  Research: "bg-berry/15 text-berry",
  Video: "bg-sun text-sun-foreground",
  Workshop: "bg-primary-soft text-primary",
};

const FOCUS_TONE: Record<FocusArea, { dot: string; chip: string }> = {
  "Responsible Gaming": { dot: "bg-primary", chip: "bg-primary-soft text-primary" },
  "Tech Misuse": { dot: "bg-berry", chip: "bg-berry/10 text-berry" },
};

const ALL_TYPES: ("All" | TSResourceType)[] = ["All", "Article", "Guide", "Toolkit", "Research", "Video", "Workshop"];
const ALL_FOCUS: ("All" | FocusArea)[] = ["All", "Responsible Gaming", "Tech Misuse"];
const ALL_AUDIENCES = ["All", ...TECHSAFE_DATABASE.filterConfig.audiences];

function ResearchTab() {
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState<"All" | FocusArea>("All");
  const [type, setType] = useState<"All" | TSResourceType>("All");
  const [audience, setAudience] = useState<string>("All");
  const [whatsappOnly, setWhatsappOnly] = useState(false);
  const [downloadableOnly, setDownloadableOnly] = useState(false);

  const filtered = useMemo<TSResource[]>(() => {
    const q = query.trim().toLowerCase();
    return TECHSAFE_DATABASE.resources.filter((r) => {
      if (focus !== "All" && r.focusArea !== focus) return false;
      if (type !== "All" && r.type !== type) return false;
      if (audience !== "All" && !r.audience.includes(audience)) return false;
      if (whatsappOnly && !r.whatsappEnabled) return false;
      if (downloadableOnly && !r.downloadable) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q)) ||
        r.source.toLowerCase().includes(q)
      );
    });
  }, [query, focus, type, audience, whatsappOnly, downloadableOnly]);

  const counts = useMemo(() => {
    const total = TECHSAFE_DATABASE.resources.length;
    const wa = TECHSAFE_DATABASE.resources.filter((r) => r.whatsappEnabled).length;
    const dl = TECHSAFE_DATABASE.resources.filter((r) => r.downloadable).length;
    return { total, wa, dl };
  }, []);

  return (
    <>
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Badge variant="secondary" className="rounded-full bg-background px-3 py-1.5 text-xs font-bold shadow-sm">
              <Sparkles className="mr-1 size-3.5 text-primary" /> {counts.total} resources
            </Badge>
            <Badge variant="secondary" className="rounded-full bg-background px-3 py-1.5 text-xs font-bold shadow-sm">
              <MessageCircle className="mr-1 size-3.5 text-[oklch(0.7_0.18_150)]" /> {counts.wa} on WhatsApp
            </Badge>
            <Badge variant="secondary" className="rounded-full bg-background px-3 py-1.5 text-xs font-bold shadow-sm">
              <Download className="mr-1 size-3.5 text-berry" /> {counts.dl} downloadable
            </Badge>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-y border-border/60 bg-card/90 backdrop-blur supports-[backdrop-filter]:bg-card/70">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title, tag, source…"
                  className="rounded-full border-border/70 pl-9"
                  aria-label="Search resources"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setWhatsappOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    whatsappOnly ? "bg-[oklch(0.7_0.18_150)] text-white shadow-sm" : "bg-muted text-foreground hover:bg-muted/70"
                  }`}
                >
                  <MessageCircle className="size-3.5" /> WhatsApp only
                </button>
                <button
                  type="button"
                  onClick={() => setDownloadableOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    downloadableOnly ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-foreground hover:bg-muted/70"
                  }`}
                >
                  <Download className="size-3.5" /> Downloadable
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ALL_FOCUS.map((f) => {
                const active = focus === f;
                const Icon = f === "Responsible Gaming" ? Gamepad2 : f === "Tech Misuse" ? ShieldAlert : Sparkles;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFocus(f)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      active ? "bg-foreground text-background shadow-sm" : "bg-muted text-foreground hover:bg-muted/70"
                    }`}
                  >
                    <Icon className="size-3.5" /> {f}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {ALL_TYPES.map((t) => {
                  const active = type === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                        active ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <span className="hidden sm:inline">Audience</span>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="rounded-full border border-border/70 bg-background px-3 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="Filter by audience"
                >
                  {ALL_AUDIENCES.map((a) => (<option key={a} value={a}>{a}</option>))}
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mb-6 flex items-baseline justify-between">
            <p className="text-sm font-semibold text-muted-foreground">
              Showing <span className="text-foreground">{filtered.length}</span> of {counts.total} resources
            </p>
            {(focus !== "All" || type !== "All" || audience !== "All" || whatsappOnly || downloadableOnly || query) && (
              <button
                type="button"
                onClick={() => { setQuery(""); setFocus("All"); setType("All"); setAudience("All"); setWhatsappOnly(false); setDownloadableOnly(false); }}
                className="text-xs font-bold uppercase tracking-wider text-primary hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <Reveal>
              <div className="rounded-3xl border-2 border-dashed border-border/60 bg-muted/30 p-12 text-center">
                <p className="font-display text-xl font-bold text-foreground">No resources match those filters</p>
                <p className="mt-2 text-sm text-muted-foreground">Try removing a filter, or request a custom resource on WhatsApp.</p>
                <div className="mt-6 flex justify-center"><WhatsAppButton label="Request a resource" /></div>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r, i) => (
                <Reveal key={r.id} delay={Math.min(i * 40, 240)}>
                  <TSResourceCard resource={r} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">Want a resource sent straight to your phone?</p>
            <WhatsAppButton label="Get resources on WhatsApp" />
          </div>
        </div>
      </section>
    </>
  );
}

function TSResourceCard({ resource: r }: { resource: TSResource }) {
  const Icon = TYPE_ICON[r.type];
  const focusTone = FOCUS_TONE[r.focusArea];
  const requestMessage = r.whatsappKeyword
    ? `Hi HLTYBeings, please send me the "${r.title}" (keyword: ${r.whatsappKeyword}).`
    : `Hi HLTYBeings, I'd like to access "${r.title}".`;
  const waLink = whatsappLinkFor(requestMessage);
  const meta = r.readTime ?? r.duration;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border/60 bg-background p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop">
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${focusTone.chip}`}>
          <span className={`size-1.5 rounded-full ${focusTone.dot}`} />
          {r.focusArea}
        </span>
        <span className={`grid size-10 place-items-center rounded-2xl ${TYPE_TONE[r.type]} shadow-sm transition-transform group-hover:rotate-[-6deg]`}>
          <Icon className="size-4" strokeWidth={2.4} />
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">{r.title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <span className="rounded bg-muted px-1.5 py-0.5 uppercase tracking-wider">{r.type}</span>
        </span>
        {meta && (<span className="inline-flex items-center gap-1"><Clock className="size-3" /> {meta}</span>)}
        {r.pages && <span>· {r.pages} pages</span>}
        <span>· {r.year}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {r.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">#{t}</span>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
        <div className="flex items-center gap-1.5">
          {r.whatsappEnabled && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[oklch(0.95_0.05_150)] px-2 py-0.5 text-[10px] font-bold text-[oklch(0.4_0.12_150)]">
              <MessageCircle className="size-3" /> WhatsApp
            </span>
          )}
          {r.downloadable && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
              <Download className="size-3" /> {r.fileFormat ?? "Download"}
            </span>
          )}
        </div>
        <Button asChild size="sm" variant="ghost" className="h-8 gap-1 rounded-full px-3 text-xs font-bold text-primary hover:bg-primary-soft hover:text-primary">
          <a href={r.whatsappEnabled ? waLink : WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {r.whatsappEnabled ? "Get it" : "Request"}
          </a>
        </Button>
      </div>
      <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">Source · {r.source}</p>
    </article>
  );
}
