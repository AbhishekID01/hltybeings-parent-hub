export type DesignFormat = "PDF" | "PNG" | "Wallpaper";

export interface Design {
  id: string;
  title: string;
  description: string;
  format: DesignFormat;
  pages?: number;
  emoji: string;
  tone: "primary" | "mint" | "sun" | "berry" | "sky";
  ages: string;
  // For now these point at downloadable placeholders. Drop real PDFs into /public/designs/
  href: string;
}

export const DESIGNS: Design[] = [
  {
    id: "weekly-routine-chart",
    title: "Weekly Routine Chart",
    description: "Blank + filled examples by age. Stick on the fridge.",
    format: "PDF",
    pages: 4,
    emoji: "📅",
    tone: "primary",
    ages: "All ages",
    href: "/designs/weekly-routine-chart.pdf",
  },
  {
    id: "gaming-time-budget",
    title: "Gaming Time Budget Tracker",
    description: "Sticker-style boxes to tick off each day's allowance.",
    format: "PDF",
    pages: 1,
    emoji: "🎮",
    tone: "berry",
    ages: "8–14",
    href: "/designs/gaming-time-budget.pdf",
  },
  {
    id: "family-tech-agreement",
    title: "Family Tech Agreement",
    description: "A one-pager parents and kids co-sign together.",
    format: "PDF",
    pages: 1,
    emoji: "🤝",
    tone: "mint",
    ages: "All ages",
    href: "/designs/family-tech-agreement.pdf",
  },
  {
    id: "phone-free-zone-hangers",
    title: "Phone-Free Zone Door Hangers",
    description: "Cut-out signs for bedrooms, dining table, study desk.",
    format: "PDF",
    pages: 3,
    emoji: "🚪",
    tone: "sun",
    ages: "All ages",
    href: "/designs/phone-free-zone-hangers.pdf",
  },
  {
    id: "calm-lockscreens",
    title: "Calm Lock-screen Wallpapers",
    description: "“Pause. Breathe. Then play.” — kid-friendly phone wallpapers.",
    format: "Wallpaper",
    emoji: "📱",
    tone: "sky",
    ages: "10–17",
    href: "/designs/calm-lockscreens.zip",
  },
  {
    id: "reward-sticker-chart",
    title: "Reward Sticker Chart",
    description: "Collectible stickers for every healthy-habit win.",
    format: "PDF",
    pages: 2,
    emoji: "⭐",
    tone: "sun",
    ages: "6–10",
    href: "/designs/reward-sticker-chart.pdf",
  },
];

export const designById = (id: string) => DESIGNS.find((d) => d.id === id);
