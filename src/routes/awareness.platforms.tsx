import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { platforms } from "@/data/awareness";

export const Route = createFileRoute("/awareness/platforms")({
  head: () => ({
    meta: [
      { title: "Platform Map — Where Gen Alpha lives online | HLTYBeings" },
      {
        name: "description",
        content:
          "What kids actually do on YouTube, TikTok, Roblox, Snapchat, Discord and more — risk levels and key stats.",
      },
      { property: "og:title", content: "Platform Map — HLTYBeings" },
      {
        property: "og:description",
        content: "Parent guide to every major platform Gen Alpha uses — what it is, why kids love it, what to know.",
      },
    ],
  }),
  component: PlatformsPage,
});

const RISK_TONE: Record<string, string> = {
  Low: "bg-risk-1/40 text-foreground",
  Medium: "bg-risk-3/50 text-foreground",
  High: "bg-risk-4/85 text-white",
  "Very High": "bg-risk-5 text-white",
};

const EMOJI: Record<string, string> = {
  YouTube: "📺",
  TikTok: "🎵",
  Roblox: "🟦",
  Snapchat: "👻",
  Instagram: "📷",
  Discord: "💬",
  Twitch: "🎮",
  WhatsApp: "💚",
  Telegram: "✈️",
  BeReal: "📸",
  Reddit: "🟧",
};

function emojiFor(name: string) {
  for (const k of Object.keys(EMOJI)) if (name.includes(k)) return EMOJI[k];
  return "📱";
}

function PlatformsPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Where Gen Alpha <span className="text-brand-gradient">lives online</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            A parent-friendly map of every major platform — what it is, why kids love it, what to watch.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 40}>
              <article className="flex h-full flex-col gap-3 rounded-3xl border-2 border-border/60 bg-card p-5 shadow-pop transition-all hover:-translate-y-0.5 hover:border-primary/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-2xl">
                      {emojiFor(p.name)}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">{p.name}</h3>
                      {p.ageRange && (
                        <p className="text-xs text-muted-foreground">Used {p.ageRange}</p>
                      )}
                    </div>
                  </div>
                  {p.riskLevel && (
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        RISK_TONE[p.riskLevel] ?? "bg-muted text-muted-foreground"
                      }`}
                    >
                      {p.riskLevel}
                    </span>
                  )}
                </div>

                {p.whatItIs && (
                  <Field label="What it is">{p.whatItIs}</Field>
                )}
                {p.whyKidsLove && (
                  <Field label="Why kids love it">{p.whyKidsLove}</Field>
                )}
                {p.parentsShouldKnow && (
                  <Field label="What parents should know" highlight>
                    {p.parentsShouldKnow}
                  </Field>
                )}
                {p.keyStat && (
                  <p className="mt-auto rounded-xl bg-primary-soft p-3 text-xs font-semibold text-primary">
                    📊 {p.keyStat}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  highlight = false,
}: {
  label: string;
  children: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className={highlight ? "rounded-xl border border-risk-4/30 bg-risk-4/5 p-3" : ""}>
      <p className={`text-[11px] font-bold uppercase tracking-wider ${highlight ? "text-risk-4" : "text-muted-foreground"}`}>
        {label}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-foreground">{children}</p>
    </div>
  );
}
