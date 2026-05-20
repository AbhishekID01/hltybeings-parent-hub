// Lightweight client-side store for visitor preferences.
// Used to personalise plan recommendations and CTAs across pages.
// Persisted in localStorage. SSR-safe (no-ops on server).

import { useEffect, useState } from "react";

export interface VisitorPrefs {
  /** Child age in years (3-20). */
  childAge?: number;
  /** Free-form labels of concerns the parent selected. */
  concerns?: string[];
  /** Latest risk score (0-100), if a scan was completed. */
  riskScore?: number;
  /** Latest risk band ("Green" | "Amber" | "Red"). */
  riskBand?: string;
  /** ISO timestamp of the last update. */
  updatedAt?: string;
}

const STORAGE_KEY = "hltybeings:visitor-prefs:v1";
const EVENT_NAME = "hltybeings:visitor-prefs-change";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function getVisitorPrefs(): VisitorPrefs {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as VisitorPrefs) : {};
  } catch {
    return {};
  }
}

export function setVisitorPrefs(patch: Partial<VisitorPrefs>): VisitorPrefs {
  if (!isBrowser()) return patch as VisitorPrefs;
  const current = getVisitorPrefs();
  const next: VisitorPrefs = {
    ...current,
    ...patch,
    // Merge concerns instead of overwriting when both exist
    concerns:
      patch.concerns !== undefined
        ? Array.from(new Set(patch.concerns))
        : current.concerns,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch {
    /* quota or privacy mode — ignore */
  }
  return next;
}

export function clearVisitorPrefs(): void {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch {
    /* ignore */
  }
}

/** React hook — reads prefs and re-renders on changes (same tab + cross-tab). */
export function useVisitorPrefs(): VisitorPrefs {
  const [prefs, setPrefs] = useState<VisitorPrefs>({});

  useEffect(() => {
    setPrefs(getVisitorPrefs());
    const onChange = () => setPrefs(getVisitorPrefs());
    window.addEventListener(EVENT_NAME, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVENT_NAME, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return prefs;
}

/** Returns the recommended plan id based on saved prefs. */
export function recommendedPlanId(prefs: VisitorPrefs): "family" | "family_plus" {
  if (prefs.riskBand === "Red") return "family_plus";
  if ((prefs.concerns?.length ?? 0) >= 4) return "family_plus";
  if ((prefs.childAge ?? 0) >= 13) return "family_plus";
  return "family";
}
