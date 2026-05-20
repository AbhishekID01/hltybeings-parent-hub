// Awareness Hub — re-exports + helpers
export * from "./challenges";
export * from "./dangers";
export * from "./age-map";
export * from "./platforms";
export * from "./symptoms";
export * from "./talks";

import { challenges, type Challenge } from "./challenges";
import { dangers, type DigitalDanger } from "./dangers";

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find((c) => c.id === id);
}

export function getChallengeByName(name: string): Challenge | undefined {
  const n = name.trim().toLowerCase();
  return challenges.find((c) => c.name.toLowerCase() === n);
}

export function searchChallenges(query: string): Challenge[] {
  if (!query.trim()) return [...challenges];
  const q = query.toLowerCase();
  return challenges.filter((c) => {
    const hay = [
      c.name, c.aka, c.description, c.category, c.platforms,
      c.kidsSearch, c.warningSigns, c.relatedChallenges,
    ].filter(Boolean).join(" ").toLowerCase();
    return hay.includes(q);
  });
}

export function searchDangers(query: string): DigitalDanger[] {
  if (!query.trim()) return [...dangers];
  const q = query.toLowerCase();
  return dangers.filter((d) => {
    const hay = [d.danger, d.description, d.platforms, d.warningSigns, d.keyStat]
      .filter(Boolean).join(" ").toLowerCase();
    return hay.includes(q);
  });
}

export const TOP_RISK_CHALLENGES = challenges
  .filter((c) => c.risk === 5 && (c.status ?? "").toUpperCase().includes("ACTIVE"))
  .slice(0, 3);
