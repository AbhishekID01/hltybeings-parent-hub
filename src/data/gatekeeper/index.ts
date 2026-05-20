import { SHOWS } from "./shows";
import { GAMES } from "./games";
import { APPS } from "./apps";
import type { GatekeeperEntry, GatekeeperType } from "./types";

export * from "./types";

export const ALL_ENTRIES: GatekeeperEntry[] = [...SHOWS, ...GAMES, ...APPS];

export function getEntry(type: GatekeeperType, slug: string): GatekeeperEntry | undefined {
  return ALL_ENTRIES.find((e) => e.type === type && e.slug === slug);
}

export function searchEntries(query: string, filters?: {
  type?: GatekeeperType | "all";
  maxAge?: number;
}): GatekeeperEntry[] {
  const q = query.trim().toLowerCase();
  return ALL_ENTRIES.filter((e) => {
    if (filters?.type && filters.type !== "all" && e.type !== filters.type) return false;
    if (filters?.maxAge && e.hltyAge > filters.maxAge) return false;
    if (!q) return true;
    const hay = [
      e.name, e.publisher, e.what, e.whyKidsLoveIt, e.verdict,
      ...e.tags, ...e.betterAlternatives,
    ].join(" ").toLowerCase();
    return hay.includes(q);
  });
}

export { SHOWS, GAMES, APPS };
