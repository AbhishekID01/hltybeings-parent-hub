import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RiskScanResult } from "@/actions/risk-scan.functions";
import { buyPlanForLink, crisisPackLink, riskScanEmailMeLink, writeThisForMeLink } from "@/lib/links";

interface Recommendation {
  title: string;
  pitch: string;
  priceLabel: string;
  ctaText: string;
  href: string;
  internalHref?: string;
  tone: "mint" | "berry" | "sun";
  tier: string;
}

function pickRecommendation(result: RiskScanResult, childAge: number): Recommendation {
  const situation = `${result.band} band (${result.score}/100) for ${childAge}-yr-old — ${result.headline}`;

  if (result.band === "Red") {
    return {
      tier: "Crisis Pack",
      title: "This is the situation Crisis Pack was built for",
      pitch:
        "Your scan flagged a high-risk pattern. The Crisis Pack is a 7-day intensive: same-day coach, video call in 24 hrs, written action plan, emergency scripts. One-time payment, no subscription.",
      priceLabel: "₹2,999 · one-time · 7-day intensive",
      ctaText: "Start Crisis Pack on WhatsApp",
      href: crisisPackLink(situation),
      internalHref: "/crisis-pack",
      tone: "berry",
    };
  }

  if (result.band === "Amber") {
    return {
      tier: "Family+",
      title: "Family+ — coach in the loop within the day",
      pitch:
        "You're in the warning zone. Family+ adds a real coach on WhatsApp (same-day reply), 2 video calls a month, and a custom plan for your child's age. This is where most parents stop the slide.",
      priceLabel: "₹1,999/mo · cancel anytime",
      ctaText: "Start Family+ on WhatsApp",
      href: buyPlanForLink("family_plus", situation),
      internalHref: "/plans",
      tone: "sun",
    };
  }

  // Green
  return {
    tier: "Family",
    title: "You're doing well — Family Plan keeps you ahead",
    pitch:
      "Your scan is in the healthy zone. Family Plan keeps it that way: weekly Trend Radar so you know what's coming, all guides + printables, and 5 WhatsApp questions a month for when something does come up.",
    priceLabel: "₹499/mo · cancel anytime",
    ctaText: "Start Family on WhatsApp",
    href: buyPlanForLink("family", situation),
    internalHref: "/plans",
    tone: "mint",
  };
}

const TONE_STYLES: Record<Recommendation["tone"], { wrap: string; chip: string; button: string }> = {
  mint: {
    wrap: "border-mint-foreground/30 bg-gradient-to-br from-mint/40 to-mint/10",
    chip: "bg-mint-foreground text-mint",
    button: "",
  },
  sun: {
    wrap: "border-sun-foreground/30 bg-gradient-to-br from-sun/50 to-sun/10",
    chip: "bg-sun-foreground text-sun",
    button: "",
  },
  berry: {
    wrap: "border-berry/40 bg-gradient-to-br from-berry/15 to-berry/5",
    chip: "bg-berry text-primary-foreground",
    button: "",
  },
};

export function RiskScanRecommendation({
  result,
  childAge,
}: {
  result: RiskScanResult;
  childAge: number;
}) {
  const rec = pickRecommendation(result, childAge);
  const tone = TONE_STYLES[rec.tone];
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleEmailMe = async () => {
    if (!emailValid) {
      toast.error("Enter a valid email so we can send your plan.");
      return;
    }
    // Open WhatsApp with the email-me message; the team confirms + sends the PDF.
    // (When Cloud is enabled we'll swap this for a server fn that stores + emails directly.)
    const href = riskScanEmailMeLink({
      email,
      band: result.band,
      score: result.score,
      age: childAge,
    });
    window.open(href, "_blank", "noopener");
    setEmailSent(true);
    toast.success("Sent — confirm on WhatsApp and we'll email your plan within an hour.");
  };

  return (
    <div className="space-y-6">
      {/* Recommendation card */}
      <div className={`rounded-3xl border-2 p-6 sm:p-8 ${tone.wrap}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${tone.chip}`}>
            <Sparkles className="size-3.5" /> Recommended for your scan
          </span>
          <span className="rounded-full border-2 border-foreground/15 bg-background/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground/70">
            {rec.tier}
          </span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
          {rec.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-foreground/85">{rec.pitch}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="gap-2 rounded-full font-semibold">
            <a href={rec.href} target="_blank" rel="noreferrer">
              <Zap className="size-4" /> {rec.ctaText}
            </a>
          </Button>
          {rec.internalHref && (
            <Button asChild variant="outline" size="lg" className="rounded-full border-2">
              <Link to={rec.internalHref}>See full details</Link>
            </Button>
          )}
          <span className="text-sm font-semibold text-foreground/70">{rec.priceLabel}</span>
        </div>

        {/* Cross-sell ladder */}
        {result.band !== "Red" && (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-foreground/15 bg-background/40 p-4 text-sm">
            <p className="font-semibold text-foreground">
              Just want one perfect script for tonight?
            </p>
            <p className="mt-1 text-muted-foreground">
              Try{" "}
              <Link to="/write-this-for-me" className="font-bold text-primary hover:underline">
                Write This For Me
              </Link>{" "}
              — ₹299 one-time, real coach writes you a single script in 6 hours.{" "}
              <a
                href={writeThisForMeLink({
                  childAge,
                  situation: `${result.band} scan: ${result.headline}`,
                  needBy: "Tonight (within 6 hrs)",
                })}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-primary hover:underline"
              >
                Order now <ArrowRight className="ml-0.5 inline size-3" />
              </a>
            </p>
          </div>
        )}
      </div>

      {/* Email capture — gated 14-day plan */}
      <div className="rounded-3xl border-2 border-primary/30 bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Mail className="size-3.5" /> Free · email-gated
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-foreground sm:text-2xl">
              Email me my full scan + 14-day plan
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              The 3 actions above are the start. We'll email you the printable PDF, plus a
              day-by-day 14-day plan tailored to your scan band — free.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-mint-foreground" /> No spam · unsubscribe anytime
          </span>
        </div>

        {emailSent ? (
          <div className="mt-5 rounded-2xl bg-mint/30 p-4 text-sm font-semibold text-mint-foreground">
            ✓ Request sent. Confirm on WhatsApp and your plan PDF lands in your inbox within an hour.
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <Label htmlFor="scanEmail" className="sr-only">
                Email address
              </Label>
              <Input
                id="scanEmail"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={120}
                className="h-12"
              />
            </div>
            <Button size="lg" onClick={handleEmailMe} className="rounded-full font-semibold sm:w-auto">
              Email my 14-day plan
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
