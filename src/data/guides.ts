export interface GuideStep {
  day?: number;
  title: string;
  body: string;
  tinyAction: string;
}

export interface Guide {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  audience: string;
  minutes: number;
  tone: "primary" | "mint" | "sun" | "berry";
  intro: string;
  steps: GuideStep[];
}

export const GUIDES: Guide[] = [
  {
    id: "reset-week-1",
    title: "First 7 days of a screen-time reset",
    subtitle: "A gentle, day-by-day plan parents can follow without arguments.",
    emoji: "🌅",
    audience: "Parents of 8–14",
    minutes: 8,
    tone: "primary",
    intro:
      "Reset weeks fail when they feel like punishment. This 7-day plan replaces screen time with structured alternatives — one swap at a time. By Sunday, your child will have new defaults, not new rules.",
    steps: [
      { day: 1, title: "Make the agreement, not the rule", body: "Sit together. Show this guide. Explain that the family is doing a reset — not just the child. Sign a one-page agreement together (use our printable).", tinyAction: "Print and sign the Family Tech Agreement tonight." },
      { day: 2, title: "Move the chargers", body: "Move every charger out of bedrooms today — including yours. Set up one shared charging station in a common area.", tinyAction: "Photograph the new charging station and put it on the fridge." },
      { day: 3, title: "Build a default alternative", body: "Place 3 'instead-of' items where the device used to be: a book, a sketchpad, a Rubik's cube. Friction drops, swaps rise.", tinyAction: "Lay out the 3 items before evening screen time normally starts." },
      { day: 4, title: "Introduce save-point exits", body: "Agree on how every gaming or video session ends — never mid-match, never mid-episode. Predictable endings stop 70% of arguments.", tinyAction: "Set a 'last episode' or 'last match' rule together for tonight." },
      { day: 5, title: "Phone-free dinner", body: "All phones — including parents' — go in a basket at dinner. Talk about something funny that happened today.", tinyAction: "Stack the phones. Notice how long dinner lasts." },
      { day: 6, title: "Plan a Saturday outing", body: "One screen-free outing — park, market, cooking together. Doesn't matter what. Matters that it happened.", tinyAction: "Tell your child the plan tonight so they wake up looking forward to it." },
      { day: 7, title: "Reflect together", body: "Three questions: What was easier than expected? What was hardest? What's one thing we keep next week?", tinyAction: "Write the answers down. Set the keeper as next week's default." },
    ],
  },
  {
    id: "bedtime-3-step",
    title: "Phone at bedtime — the 3-step swap",
    subtitle: "Stop the late-night scroll without a fight.",
    emoji: "🌙",
    audience: "Parents of 10–17",
    minutes: 5,
    tone: "berry",
    intro:
      "Bedtime phones are the single biggest sleep killer for Indian teens. You don't need rules — you need three swaps. Do these in order, one per week.",
    steps: [
      { title: "Swap the alarm", body: "Buy any cheap analog or digital alarm clock. The #1 reason teens keep phones in bed is 'it's my alarm'. Remove the reason.", tinyAction: "Order an alarm clock today. ₹200 fixes it." },
      { title: "Swap the bedtime ritual", body: "Replace 30 min of scroll with 20 min of reading + 10 min of music or stretching. The brain needs a wind-down — give it a better one.", tinyAction: "Place a book on the pillow before they walk in tonight." },
      { title: "Swap the location", body: "Phone charges in the living room. No exceptions, including for parents. This is where most families succeed or fail.", tinyAction: "Move yours first. Kids copy 4× more than they obey." },
    ],
  },
];

export const guideById = (id: string) => GUIDES.find((g) => g.id === id);
