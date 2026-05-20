// 4-week visual calendar of recurring drops shown on /plans.

export type CalendarItem = {
  day: string;
  emoji: string;
  label: string;
  /** Optional: which pillar this maps to. */
  pillar?: "trend" | "good-news" | "culture" | "gatekeeper" | "circle" | "toolkit";
  /** Members-only badge. */
  paid?: boolean;
};

export type CalendarWeek = {
  label: string;
  items: CalendarItem[];
};

export const MONTHLY_CALENDAR: CalendarWeek[] = [
  {
    label: "Week 1",
    items: [
      { day: "Mon", emoji: "📊", label: "Monthly Trend Report PDF", pillar: "trend", paid: true },
      { day: "Tue", emoji: "🚨", label: "Trend Radar alert", pillar: "trend" },
      { day: "Wed", emoji: "🎭", label: "Slang of the Week", pillar: "culture" },
      { day: "Thu", emoji: "🎯", label: "New Playcard / Guide", pillar: "toolkit" },
      { day: "Fri", emoji: "✨", label: "Good News digest", pillar: "good-news" },
      { day: "Sat", emoji: "💬", label: "Live Parent Circle call", pillar: "circle", paid: true },
    ],
  },
  {
    label: "Week 2",
    items: [
      { day: "Tue", emoji: "🚨", label: "Trend Radar alert", pillar: "trend" },
      { day: "Wed", emoji: "🎮", label: "Game of the Month brief", pillar: "culture" },
      { day: "Thu", emoji: "📚", label: "10 new Gatekeeper ratings", pillar: "gatekeeper" },
      { day: "Fri", emoji: "✨", label: "Good News + Parent of the Week", pillar: "good-news" },
    ],
  },
  {
    label: "Week 3",
    items: [
      { day: "Tue", emoji: "🚨", label: "Trend Radar alert", pillar: "trend" },
      { day: "Wed", emoji: "🎬", label: "Creator Watch", pillar: "culture" },
      { day: "Thu", emoji: "🛠", label: "New assessment / printable", pillar: "toolkit" },
      { day: "Fri", emoji: "✨", label: "Good News digest", pillar: "good-news" },
      { day: "Sun", emoji: "🎤", label: "Founder AMA", pillar: "circle", paid: true },
    ],
  },
  {
    label: "Week 4",
    items: [
      { day: "Tue", emoji: "🚨", label: "Trend Radar alert", pillar: "trend" },
      { day: "Wed", emoji: "🎵", label: "Music & Memes brief", pillar: "culture" },
      { day: "Thu", emoji: "📖", label: "Gatekeeper Editor's pick", pillar: "gatekeeper" },
      { day: "Fri", emoji: "✨", label: "Good News + month wrap", pillar: "good-news" },
    ],
  },
];

export const PILLARS = [
  {
    id: "trend",
    title: "Trend Radar",
    icon: "📡",
    promise: "We watch so you don't have to. New + resurfacing dangers, every Tuesday.",
    href: "/trends/radar",
  },
  {
    id: "good-news",
    title: "Good News Weekly",
    icon: "✨",
    promise: "Every Friday: 3 wins, 1 hopeful study, and one parent's real story.",
    href: "/good-news",
  },
  {
    id: "culture",
    title: "Culture Decoder",
    icon: "🎭",
    promise: "Slang, creators, games, music — what your kid is into right now.",
    href: "/culture",
  },
  {
    id: "gatekeeper",
    title: "Gatekeeper Ratings",
    icon: "🛡️",
    promise: "Search any show, game, or app — get a 30-second parent verdict.",
    href: "/gatekeeper",
  },
  {
    id: "circle",
    title: "Parent Circle",
    icon: "👥",
    promise: "Country + age cohort rooms. You're not the only one figuring this out.",
    href: "/circle",
  },
] as const;
