// Centralized external links so they can be swapped in one place.
// Replace the placeholder phone number with the real HLTYBeings WhatsApp number.
export const WHATSAPP_NUMBER = "0000000000";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi HLTYBeings, I'd like help building healthier tech & gaming habits for my child.",
)}`;

export function whatsappLinkFor(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Convenience helpers for the new interactive tools.
export const playcardLink = (cardId: string) =>
  whatsappLinkFor(`play ${cardId} — send me this card's plan, please.`);

export const guideLink = (guideId: string) =>
  whatsappLinkFor(`guide ${guideId} — start the day-by-day plan on WhatsApp.`);

export const designLink = (designId: string) =>
  whatsappLinkFor(`design ${designId} — please send the printable to my WhatsApp.`);

export const scoreLink = (quizId: string, score: number, band: string) =>
  whatsappLinkFor(
    `score ${quizId} ${score} (${band}) — build my personalised plan based on these results.`,
  );

export const challengeLink = (id: string) =>
  whatsappLinkFor(`challenge ${id} — send me the full guide for this challenge.`);

export const dangerLink = (id: string) =>
  whatsappLinkFor(`danger ${id} — what should I look for and do?`);

export const symptomLink = (q: string) =>
  whatsappLinkFor(`symptom ${q} — what should I check first?`);

export const talkLink = (topic: string) =>
  whatsappLinkFor(`talk ${topic} — coach me through this conversation.`);

// --- Sales / plan-purchase helpers ---
// All checkout is WhatsApp-led for now. Each link encodes plan + context so
// the team can see exactly which problem drove the conversion.
const PLAN_LABEL: Record<string, string> = {
  family: "FAMILY (₹499/mo)",
  family_plus: "FAMILY+ (₹1,999/mo)",
  annual: "ANNUAL SAVER (₹17,990/yr)",
};

function planLabel(planId: string): string {
  return PLAN_LABEL[planId] ?? planId.toUpperCase();
}

export const buyPlanLink = (planId: string) =>
  whatsappLinkFor(`Hi HLTYBeings — I'd like to start the ${planLabel(planId)} plan.`);

export const buyPlanForLink = (planId: string, context: string) =>
  whatsappLinkFor(
    `Hi HLTYBeings — I'd like the ${planLabel(planId)} plan to help with: ${context}.`,
  );

export const exitIntentLink = () =>
  whatsappLinkFor(
    "Hi HLTYBeings — please send me a free 5-minute plan. My child is age ___ and my biggest worry is ___.",
  );

// Crisis Pack — one-time ₹2,999 7-day intensive.
export const crisisPackLink = (situation?: string) =>
  whatsappLinkFor(
    situation
      ? `Hi HLTYBeings — I want the CRISIS PACK (₹2,999, 7-day intensive). My situation: ${situation}.`
      : `Hi HLTYBeings — I want the CRISIS PACK (₹2,999, 7-day intensive). Please tell me how to start.`,
  );

// Write This For Me — one-time ₹299 single-script SKU.
export const writeThisForMeLink = (params: {
  childAge: number | string;
  situation: string;
  needBy: string;
}) =>
  whatsappLinkFor(
    `Hi HLTYBeings — I want WRITE THIS FOR ME (₹299, 1 script, 6-hr delivery).\n` +
      `Child age: ${params.childAge}\n` +
      `Situation: ${params.situation}\n` +
      `I need it by: ${params.needBy}`,
  );

// Couple invite — share a partner into the same WhatsApp room.
export const partnerInviteLink = (params: { plan: string; partnerName?: string }) =>
  whatsappLinkFor(
    `Hi HLTYBeings — I'm on the ${params.plan} plan and want to add my partner${
      params.partnerName ? ` (${params.partnerName})` : ""
    } to the same WhatsApp coaching room. Please add them.`,
  );

// Risk-scan email capture — send the parent the full PDF + 7-day plan.
export const riskScanEmailMeLink = (params: {
  email: string;
  band: string;
  score: number;
  age: number;
}) =>
  whatsappLinkFor(
    `Email me my Risk Scan PDF + 7-day plan.\n` +
      `Email: ${params.email}\n` +
      `Band: ${params.band} (${params.score}/100) · Child age: ${params.age}`,
  );


// Resource Bank — request a specific catalog item via WhatsApp.
export const resourceLink = (id: string, hook: string) =>
  whatsappLinkFor(`resource ${id} ("${hook}") — please send me this.`);

// AI Risk Scan — send the result to the team for a tailored coaching plan.
export const riskScanLink = (score: number, band: string, age: number) =>
  whatsappLinkFor(
    `AI Risk Scan: ${score}/100 (${band}) for my ${age}-year-old. Please build a tailored coaching plan based on my result.`,
  );

// Gatekeeper — request a new rating for a show / game / app.
export const gatekeeperRequestLink = (params: {
  parentName: string;
  email: string;
  childAge: number;
  itemType: string;
  itemName: string;
  whereSeen: string;
  urgency: string;
}) =>
  whatsappLinkFor(
    `Gatekeeper rating request — ${params.itemType.toUpperCase()}: "${params.itemName}". ` +
      `Parent: ${params.parentName} (${params.email}). Child age: ${params.childAge}. ` +
      `Where seen: ${params.whereSeen}. Urgency: ${params.urgency}.`,
  );

// Gatekeeper — quick "is this OK?" question on a specific item.
export const gatekeeperItemLink = (itemType: string, itemName: string) =>
  whatsappLinkFor(
    `Gatekeeper — ${itemType}: "${itemName}". Is this OK for my child? Please send the parent script.`,
  );

// Generic "notify me when this launches" lead capture for stub pages.
export const notifyLaunchLink = (feature: string, email: string) =>
  whatsappLinkFor(
    `Notify me when ${feature} launches. My email: ${email}.`,
  );

// Parent Circle — request to join a country + age cohort room.
export const joinCircleLink = (room: string) =>
  whatsappLinkFor(
    `Parent Circle — please add me to the "${room}" room.`,
  );
