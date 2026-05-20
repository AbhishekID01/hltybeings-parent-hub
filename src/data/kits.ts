// Parent Kits — group existing pages into problem-led bundles.
// Each kit is a "prescription pad": pulls from existing routes, no new content.

export type KitSectionItem = {
  to: string;
  label: string;
  desc: string;
  emoji?: string;
};

export type KitSection = {
  id: "core" | "scripts" | "science" | "replace" | "risks" | "upgrade";
  label: string;
  blurb: string;
  items: KitSectionItem[];
};

export type Kit = {
  id: string;
  slug: string;
  emoji: string;
  title: string;
  shortTitle: string;
  problem: string; // parent's pain, in their words
  promise: string; // 1-line outcome
  tonightStep: { label: string; to: string }; // first thing to do tonight
  accent: string; // tailwind gradient classes
  keywords: string[]; // for AskChat keyword routing
  sections: KitSection[];
};

export const KITS: Kit[] = [
  {
    id: "screen-reset",
    slug: "screen-reset",
    emoji: "🎮",
    title: "Screen Addiction Reset Kit",
    shortTitle: "Screen Reset",
    problem: "Screens have taken over evenings. Tantrums every time you say 'enough'.",
    promise: "A 7-day path to calmer evenings — without confiscating the device.",
    tonightStep: { label: "Start the 7-Day Reset tonight", to: "/reset-challenge" },
    accent: "from-primary/30 via-mint/30 to-sky/30",
    keywords: ["screen", "phone", "addiction", "gaming", "youtube", "dopamine", "reels"],
    sections: [
      {
        id: "core",
        label: "Core plan",
        blurb: "The structured week that resets the household, not just the kid.",
        items: [
          { to: "/reset-challenge", label: "7-Day Family Reset", desc: "Day-by-day plan with science notes", emoji: "🔄" },
          { to: "/system", label: "The HLTYBeings System", desc: "How our method works", emoji: "🧭" },
        ],
      },
      {
        id: "scripts",
        label: "Talk scripts",
        blurb: "Word-for-word lines for the hard moments.",
        items: [
          { to: "/awareness/talks", label: "Withdrawal & balance scripts", desc: "What to say when they push back", emoji: "💬" },
          { to: "/parent-tips", label: "Parent tips", desc: "Bite-sized scripts for every flashpoint", emoji: "🗣️" },
        ],
      },
      {
        id: "science",
        label: "The science",
        blurb: "Why this works — the biology of dopamine and screens.",
        items: [
          { to: "/science", label: "Dopamine, sleep & screens", desc: "Plain-English neuroscience", emoji: "🧠" },
          { to: "/brain-chemistry", label: "Brain chemistry cards", desc: "9-tile actions per chemical", emoji: "✨" },
        ],
      },
      {
        id: "replace",
        label: "Replacements",
        blurb: "What to put IN matters more than what you take OUT.",
        items: [
          { to: "/activities", label: "Screen-free activities", desc: "50+ ideas by body system", emoji: "🌿" },
          { to: "/playcards", label: "Playcards", desc: "Tap-flip habit cards for daily use", emoji: "🎴" },
        ],
      },
      {
        id: "risks",
        label: "Risks to know",
        blurb: "Spot the warning signs early.",
        items: [
          { to: "/awareness/symptoms", label: "Symptom Lookup", desc: "“I noticed this in my child…”", emoji: "🔎" },
          { to: "/trends/radar", label: "Trend Radar", desc: "Weekly alert on new dangers", emoji: "📡" },
        ],
      },
      {
        id: "upgrade",
        label: "Need more help",
        blurb: "When a free plan isn't enough.",
        items: [
          { to: "/crisis-pack", label: "Crisis Pack — ₹2,999", desc: "7-day intensive with a coach", emoji: "🆘" },
          { to: "/plans", label: "Family+ plan", desc: "Coach-led monthly support", emoji: "💎" },
        ],
      },
    ],
  },
  {
    id: "sleep-fix",
    slug: "sleep-fix",
    emoji: "🌙",
    title: "Sleep Fix Kit",
    shortTitle: "Sleep Fix",
    problem: "Bedtime is a 90-minute battle. Kid is up till 11, exhausted by morning.",
    promise: "Earlier sleep, calmer mornings — using the actual biology of melatonin.",
    tonightStep: { label: "Get tonight's bedtime script", to: "/awareness/talks" },
    accent: "from-sky/30 via-primary-soft to-card",
    keywords: ["sleep", "bedtime", "tired", "melatonin", "wake up", "night"],
    sections: [
      {
        id: "core",
        label: "Core plan",
        blurb: "The two reset days that matter most for sleep.",
        items: [
          { to: "/reset-challenge", label: "7-Day Reset (Days 2 & 6)", desc: "Phones-out-of-bedroom + nature dose", emoji: "🔄" },
          { to: "/awareness/age-map", label: "Sleep needs by age", desc: "How much your child actually needs", emoji: "👶" },
        ],
      },
      {
        id: "scripts",
        label: "Bedtime scripts",
        blurb: "What to say when 'one more video' starts.",
        items: [
          { to: "/awareness/talks", label: "Bedtime talk scripts", desc: "Calm, firm, no shame", emoji: "💬" },
          { to: "/parent-tips", label: "Wind-down routines", desc: "30-min runway to lights out", emoji: "🗣️" },
        ],
      },
      {
        id: "science",
        label: "The science",
        blurb: "Sunlight, melatonin, vagal tone — explained.",
        items: [
          { to: "/science", label: "Melatonin & blue light", desc: "Why screens at 9pm wreck sleep", emoji: "🧠" },
          { to: "/brain-chemistry", label: "Serotonin → melatonin", desc: "How daytime sun makes night sleep", emoji: "✨" },
        ],
      },
      {
        id: "replace",
        label: "Replacements",
        blurb: "Swap evening screen time for sleep-promoting habits.",
        items: [
          { to: "/activities", label: "Wind-down activities", desc: "Filter: calm, low-stim", emoji: "🌿" },
          { to: "/playcards", label: "Sleep playcards", desc: "Box breathing, body scan", emoji: "🎴" },
        ],
      },
      {
        id: "risks",
        label: "Risks to know",
        blurb: "Sleep red flags that mean it's more than habit.",
        items: [
          { to: "/awareness/symptoms", label: "Sleep red flags", desc: "When to worry, when to wait", emoji: "🔎" },
        ],
      },
      {
        id: "upgrade",
        label: "Need more help",
        blurb: "1:1 sleep coaching for stubborn cases.",
        items: [
          { to: "/plans", label: "Family plan", desc: "Monthly check-ins + chat", emoji: "💎" },
          { to: "/urgent", label: "Urgent help — ₹499", desc: "Coach call within 15 min", emoji: "📞" },
        ],
      },
    ],
  },
  {
    id: "anger-behaviour",
    slug: "anger-behaviour",
    emoji: "💢",
    title: "Anger & Behaviour Kit",
    shortTitle: "Anger & Behaviour",
    problem: "Meltdowns over small things. Door-slamming. You're walking on eggshells.",
    promise: "Tools to co-regulate first, then teach — without yelling back.",
    tonightStep: { label: "Try one regulation script tonight", to: "/parent-tips" },
    accent: "from-berry/25 via-sun/20 to-card",
    keywords: ["anger", "tantrum", "meltdown", "behaviour", "behavior", "defiance", "rude"],
    sections: [
      {
        id: "core",
        label: "Core plan",
        blurb: "Regulate yourself first, then your child.",
        items: [
          { to: "/parent-tips", label: "Regulation parent tips", desc: "What to do in the moment", emoji: "🗣️" },
          { to: "/system", label: "The HLTYBeings System", desc: "The full method", emoji: "🧭" },
        ],
      },
      {
        id: "scripts",
        label: "Talk scripts",
        blurb: "Lines that defuse instead of escalate.",
        items: [
          { to: "/awareness/talks", label: "Meltdown & defiance scripts", desc: "After the storm has passed", emoji: "💬" },
        ],
      },
      {
        id: "science",
        label: "The science",
        blurb: "Why kids 'snap' — the upstairs/downstairs brain.",
        items: [
          { to: "/brain-chemistry", label: "Serotonin & oxytocin cards", desc: "The 'connect' chemicals", emoji: "✨" },
          { to: "/science", label: "Stress & co-regulation", desc: "How calm spreads in the room", emoji: "🧠" },
        ],
      },
      {
        id: "replace",
        label: "Replacements",
        blurb: "Movement, nature and connection drain the stress tank.",
        items: [
          { to: "/activities", label: "Movement & nature", desc: "Filter: BDNF, vagal tone", emoji: "🌿" },
        ],
      },
      {
        id: "risks",
        label: "Risks to know",
        blurb: "When behaviour signals something deeper.",
        items: [
          { to: "/awareness/symptoms", label: "Symptom Lookup", desc: "Behaviour red flags", emoji: "🔎" },
          { to: "/tough-topics", label: "Tough topics", desc: "Bullying, body image, self-harm", emoji: "💗" },
        ],
      },
      {
        id: "upgrade",
        label: "Need more help",
        blurb: "Talk to other parents going through the same thing.",
        items: [
          { to: "/circle", label: "Parent Circle", desc: "Country + age cohort rooms", emoji: "👥" },
          { to: "/plans", label: "Family+ plan", desc: "Coach-led support", emoji: "💎" },
        ],
      },
    ],
  },
  {
    id: "online-safety",
    slug: "online-safety",
    emoji: "🛡️",
    title: "Online Safety Kit",
    shortTitle: "Online Safety",
    problem: "You don't know what apps they're on, what they're seeing, or who's messaging them.",
    promise: "A clear map of the platforms, dangers and talk scripts you need.",
    tonightStep: { label: "Run the 60-second Risk Scan", to: "/risk-scan" },
    accent: "from-risk-5/15 via-card to-card",
    keywords: ["safety", "online", "predator", "porn", "sextortion", "instagram", "snapchat", "discord"],
    sections: [
      {
        id: "core",
        label: "Core plan",
        blurb: "Map of every risk, in one place.",
        items: [
          { to: "/awareness", label: "What Kids Face — overview", desc: "All risks in one place", emoji: "🛡️" },
          { to: "/risk-scan", label: "AI Risk Scan", desc: "Personal plan in 60 sec", emoji: "🤖" },
        ],
      },
      {
        id: "scripts",
        label: "Talk scripts",
        blurb: "The hardest conversations, scripted.",
        items: [
          { to: "/awareness/talks", label: "Porn, predators, sextortion scripts", desc: "Word-for-word", emoji: "💬" },
        ],
      },
      {
        id: "science",
        label: "Lookups",
        blurb: "Check before you allow.",
        items: [
          { to: "/awareness/platforms", label: "Apps & Platforms", desc: "Insta, Snap, Discord, Free Fire", emoji: "📱" },
          { to: "/gatekeeper", label: "Gatekeeper Ratings", desc: "Is this show / game / app OK?", emoji: "🛡️" },
        ],
      },
      {
        id: "risks",
        label: "Risks to know",
        blurb: "Viral threats and trends to watch.",
        items: [
          { to: "/awareness/challenges", label: "Viral Challenges", desc: "Blue Whale, Skull Breaker & more", emoji: "🚨" },
          { to: "/awareness/dangers", label: "Digital Dangers", desc: "Sextortion, scams, predators", emoji: "⚠️" },
          { to: "/trends/radar", label: "Trend Radar", desc: "New + resurfacing dangers weekly", emoji: "📡" },
        ],
      },
      {
        id: "replace",
        label: "Healthier alternatives",
        blurb: "Swap risky apps for richer activities.",
        items: [
          { to: "/activities", label: "Off-screen activities", desc: "What to do instead", emoji: "🌿" },
        ],
      },
      {
        id: "upgrade",
        label: "Need help fast",
        blurb: "Something has already happened.",
        items: [
          { to: "/crisis-pack", label: "Crisis Pack — ₹2,999", desc: "7-day intensive with a coach", emoji: "🆘" },
          { to: "/urgent", label: "Urgent help — ₹499", desc: "Coach in 15 min", emoji: "📞" },
        ],
      },
    ],
  },
  {
    id: "beginner",
    slug: "beginner",
    emoji: "✨",
    title: "Beginner Parent Kit",
    shortTitle: "Start Here",
    problem: "New here. Don't know where to start. Just want one thing that works.",
    promise: "A 60-second scan, a starter script, and the rest of the site — in order.",
    tonightStep: { label: "Take the 60-second Risk Scan", to: "/risk-scan" },
    accent: "from-mint/40 via-sun/30 to-card",
    keywords: ["start", "begin", "new", "help", "where"],
    sections: [
      {
        id: "core",
        label: "Start here",
        blurb: "The fastest path to your first win.",
        items: [
          { to: "/risk-scan", label: "AI Risk Scan", desc: "Personal plan in 60 sec", emoji: "🤖" },
          { to: "/system", label: "The HLTYBeings System", desc: "How our method works", emoji: "🧭" },
        ],
      },
      {
        id: "scripts",
        label: "Quick win",
        blurb: "Use this tonight.",
        items: [
          { to: "/parent-tips", label: "Free starter scripts", desc: "4 messages for tonight", emoji: "✉️" },
        ],
      },
      {
        id: "replace",
        label: "Browse the library",
        blurb: "When you're ready to explore.",
        items: [
          { to: "/playcards", label: "Playcards", desc: "Tap-flip habit cards", emoji: "🎴" },
          { to: "/life-skills", label: "Life Skills Checklist", desc: "By age, tickable", emoji: "✅" },
          { to: "/good-news", label: "Good News Weekly", desc: "Friday wins + research", emoji: "✨" },
        ],
      },
      {
        id: "science",
        label: "Understand the why",
        blurb: "The science in plain English.",
        items: [
          { to: "/science", label: "The Science", desc: "Dopamine, sleep, nutrition", emoji: "🧠" },
          { to: "/brain-chemistry", label: "Brain chemistry cards", desc: "9 actions per chemical", emoji: "✨" },
        ],
      },
      {
        id: "risks",
        label: "Know what kids face",
        blurb: "When you're ready to look at risks.",
        items: [
          { to: "/awareness", label: "What Kids Face", desc: "All risks in one place", emoji: "🛡️" },
        ],
      },
      {
        id: "upgrade",
        label: "Go further",
        blurb: "When the free stuff isn't enough.",
        items: [
          { to: "/plans", label: "See plans", desc: "Family, Family+, Annual", emoji: "💎" },
        ],
      },
    ],
  },
];

export function getKit(slug: string): Kit | undefined {
  return KITS.find((k) => k.slug === slug);
}

/** Match user free-text to a kit slug for AskChat suggestions. */
export function suggestKitsByQuery(q: string): Kit[] {
  const t = q.toLowerCase();
  return KITS.filter((k) => k.keywords.some((kw) => t.includes(kw)));
}
