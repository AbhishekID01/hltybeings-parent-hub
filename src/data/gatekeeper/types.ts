export type GatekeeperType = "show" | "game" | "app";

export interface RiskScores {
  /** 1 = none, 5 = severe */
  violence: number;
  sexual: number;
  language: number;
  substance: number;
  /** Addictive design / dark patterns / engagement loops. */
  addictive: number;
}

export interface GatekeeperEntry {
  slug: string;
  type: GatekeeperType;
  name: string;
  publisher: string;
  /** HLTYBeings-recommended minimum age (often stricter than the official rating). */
  hltyAge: number;
  /** Official platform / certificate age (Netflix, Play Store, ESRB, etc.). */
  officialAge: number;
  risks: RiskScores;
  /** Short description of what it is. */
  what: string;
  whyKidsLoveIt: string;
  /** A 1-line conversation opener for parents. */
  talkScript: string;
  /** Healthier alternatives (other entries' names, free-text). */
  betterAlternatives: string[];
  /** Markets where it's popular. */
  region: ("IN" | "GLOBAL")[];
  tags: string[];
  /** Short verdict, 1 line. */
  verdict: string;
}

export const RISK_LABELS: Record<keyof RiskScores, string> = {
  violence: "Violence",
  sexual: "Sexual content",
  language: "Strong language",
  substance: "Drugs / alcohol",
  addictive: "Addictive design",
};

export const TYPE_META: Record<GatekeeperType, { label: string; emoji: string; plural: string }> = {
  show: { label: "Show / Movie", emoji: "🎬", plural: "Shows & Movies" },
  game: { label: "Game", emoji: "🎮", plural: "Games" },
  app: { label: "App", emoji: "📱", plural: "Apps" },
};
