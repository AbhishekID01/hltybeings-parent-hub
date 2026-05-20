// Maps awareness/tool surfaces → recommended plan + headline copy.
// Edit copy here to A/B test conversion lines without touching components.
import type { PlanId } from "./plans";

export interface Upsell {
  recommend: PlanId;
  headline: string;
  body: string;
  ctaText: string;
}

export const UPSELLS = {
  awarenessHub: {
    recommend: "family" as PlanId,
    headline: "Awareness is free. The action plan is paid.",
    body: "Get a personalised weekly plan + WhatsApp coach so you know exactly what to do tonight.",
    ctaText: "See plans",
  },
  challengeDetail: {
    recommend: "family" as PlanId,
    headline: "Get a 7-day reset plan for this challenge",
    body: "Family members get a personalised plan + WhatsApp Q&A within a day.",
    ctaText: "Start Family",
  },
  dangerDetail: {
    recommend: "family_plus" as PlanId,
    headline: "Need 1:1 help with this danger?",
    body: "Family+ includes a live parent coach on WhatsApp + same-day reply.",
    ctaText: "Talk to a coach",
  },
  symptomHighRisk: {
    recommend: "family_plus" as PlanId,
    headline: "High-risk symptom — talk to a coach now",
    body: "Family+ unlocks crisis-line priority and a 1:1 coach via WhatsApp.",
    ctaText: "Get coaching now",
  },
  symptomLow: {
    recommend: "family" as PlanId,
    headline: "Get a personal plan for what you noticed",
    body: "Family includes a step-by-step plan + WhatsApp Q&A within a day.",
    ctaText: "Start Family",
  },
  ageMap: {
    recommend: "family" as PlanId,
    headline: "Get an age-specific monthly plan",
    body: "Family unlocks a routine designed for your child's exact age band.",
    ctaText: "See plans",
  },
  platforms: {
    recommend: "family" as PlanId,
    headline: "Worried about a specific platform?",
    body: "Family includes platform-specific weekly nudges (Snap, Roblox, TikTok…).",
    ctaText: "Start Family",
  },
  talks: {
    recommend: "family_plus" as PlanId,
    headline: "Practice this conversation with a coach",
    body: "Family+ includes a live coach who can roleplay tough talks with you.",
    ctaText: "Try Family+",
  },
  // Tools soft paywalls
  playcardsLocked: {
    recommend: "family" as PlanId,
    headline: "Unlock all 24+ playcards",
    body: "Family unlocks every deck, saves favourites across devices and adds new cards every month.",
    ctaText: "Unlock with Family",
  },
  assessmentPlanLocked: {
    recommend: "family" as PlanId,
    headline: "Unlock your 3-step personal plan",
    body: "Family turns your score into a personalised weekly plan + WhatsApp follow-up.",
    ctaText: "Unlock my plan",
  },
  guidesLocked: {
    recommend: "family" as PlanId,
    headline: "Unlock days 2–7 of every guide",
    body: "Family unlocks the full day-by-day playbook + printable companion.",
    ctaText: "Unlock with Family",
  },
  designsLocked: {
    recommend: "family" as PlanId,
    headline: "Unlock all printables",
    body: "Family unlocks every routine chart, agreement and wallpaper, plus monthly new drops.",
    ctaText: "Unlock all printables",
  },
  // Site-wide
  exitIntent: {
    recommend: "family" as PlanId,
    headline: "Wait — get a free 5-minute plan on WhatsApp",
    body: "Tell us your child's age + biggest worry. We'll send back what to do tonight, free.",
    ctaText: "Yes, send my plan",
  },
} as const;

export type UpsellKey = keyof typeof UPSELLS;
