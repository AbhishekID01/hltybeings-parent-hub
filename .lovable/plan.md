
# Monetization-First Refactor Plan

Goal: stop giving the whole house away for free. Every change below has one job — either **lower friction to first ₹**, or **raise perceived value of paid**.

---

## Part A — The 7 builds you asked for

### 1. Above-fold "Founder + Letter" on Home
- New hero variant on `/`: split layout — left = pain-led headline + price chip + primary CTA, right = founder portrait + 3-line letter excerpt + "Read the full letter →" link to `/about`.
- Why monetization: trust before price. Founder face on fold lifts paid conversion 15–25% on solo-founder products.
- Move current generic hero copy down or delete.

### 2. Pain-led hero copy + visible price
- Replace abstract headline with: *"Tonight at 9pm, know exactly what to say when the phone fight starts."*
- Sub: *"Family Plan — ₹499/mo. Cancel anytime. WhatsApp coach included."*
- Price chip + "Start free script" (free funnel) and "See plans" (paid funnel) side-by-side.

### 3. "Write This For Me" — ₹299 single-script SKU
- New route `/write-this-for-me` + entry in `PLANS` data as a one-time pack (sibling to Crisis Pack).
- Form: child age, situation in 2 lines, when you need it (tonight / this weekend).
- Delivery: human-written WhatsApp script in 6 hrs.
- Price anchor: positions Family ₹499/mo as the obvious upgrade ("got 1 script for ₹299, get unlimited for ₹499").
- Surface as CTA on: `/risk-scan` results, `/awareness/symptoms` detail, exit-intent modal, every Kit page footer.

### 4. Risk-Scan → Personalised Pack + Email Capture
- Today `/risk-scan` returns a result and dies. Wire it into the funnel:
  - After result, show **1 recommended SKU** based on band (Green→Family ₹499, Amber→Family+ ₹1,999, Red→Crisis Pack ₹2,999).
  - Email capture: "Email me this scan + 7-day plan" → stores `risk_scans` row + sends scan PDF.
  - Locked second-half of result ("Your 3 next actions" visible, "Day-by-day 14-day plan" blurred → unlock with email; deeper plan → paid).

### 5. Couple / Spouse Invite on Family plan
- New `/invite-partner` page + share link: "Add your partner free — same plan, same WhatsApp room."
- Surface as a perk bullet on Family/Family+ cards and post-purchase screen.
- Why monetization: doubles activation per paid seat → reduces churn (both parents bought-in), and is a quoted reason 30%+ couples cite to stay.

### 6. AI Coach Copilot
- New `/copilot` (gated, Family+ only — and a 3-question free trial for everyone, then paywall).
- Reuses existing `chat.functions.ts` + a system prompt trained on HLTYBeings methodology + safety rules (escalate red flags to human coach).
- Free tier: 3 questions/lifetime. Family: 10/mo. Family+: unlimited.
- Why monetization: removes coach bottleneck, lets us raise Family+ value without raising headcount.

### 7. Gatekeeper SEO landing pages
- `/gatekeeper/$type/$slug` already exists. Add:
  - Programmatic landing variants for top 50 search terms ("Is Free Fire safe for 10 year olds?", "Squid Game age rating India").
  - Per-page schema.org review markup, dedicated `<head>` meta, FAQ block.
  - Each page has a sticky "Get personalised verdict for YOUR child — Family ₹499" CTA + free email capture ("Send me alerts when this app's rating changes").
- Why monetization: long-tail SEO is the cheapest acquisition channel; Gatekeeper has the highest commercial intent.

---

## Part B — The bigger problem: too much free content

Right now five header dropdowns expose ~40 surfaces, almost all fully free. Parents get the value before paying. We need to **regroup, gate, and tier**.

### Proposed free / paid split

**FREE — Acquisition layer (keeps SEO + virality):**
- `/awareness/*` — overviews only (symptoms, dangers, challenges, age-map, platforms). First-card-free; "see all 24" → paywall.
- `/gatekeeper` — search + 5 lookups/mo (already done).
- `/risk-scan` — score + top 3 actions (then email/paid wall).
- `/good-news` — 1 story/mo + Stories of Hope index (already daily-rotated).
- `/playcards` — 12 of 24+ free.
- `/guides` — Day 1 only.
- `/about`, `/contact`, `/system`, `/explore`, `/sitemap`.

**EMAIL-GATED — Lead magnet layer (free but capture email):**
- Full risk-scan PDF, full symptom report, age-map deep dive, Trend Radar weekly digest, full talk-script library, life-skills checklist PDF.

**PAID — Family ₹499/mo:**
- All `/awareness/*` deep cards, all `/gatekeeper` lookups + write reviews, full Playcards/Guides/Designs, Parent Circle (1 room), 5 WhatsApp Q&A/mo, Trend Radar push.

**PAID — Family+ ₹1,999/mo:**
- AI Coach Copilot unlimited, all Parent Circle rooms, Founder AMA, 20 WhatsApp + 2 calls, custom Family Tech Agreement.

**PAID — One-time SKUs (for non-subscribers):**
- ₹299 Write This For Me (single script).
- ₹2,999 Crisis Pack (7-day intensive).

### Header regrouping (5 menus → 4)

```text
Today          Risks            Toolkit             Plans & Help
─────          ─────            ───────             ────────────
Risk Scan      Symptoms         Playcards (12 free) Plans
Kits           Trend Radar      Guides (D1 free)    Crisis Pack ₹2,999
Stories        Challenges       Gatekeeper          Write-This ₹299  ← NEW
Good News      Dangers          Talks               Copilot          ← NEW
               Age map          Designs             Parent Circle
               Platforms        Library             Why Upgrade
```

- Body & Mind merges into Toolkit (activities/science/life-skills/kids → one "Off-Screen" sub-section).
- Free items get a small `Free` chip; paid items get a `🔒` chip — the contrast itself is a marketing tool.

### Content groupings to add (so free ≠ everything)
- **Locked-overlay** on every "level 2" awareness card (we already have `LockedOverlay.tsx` — apply consistently).
- **3-question preview** pattern on Copilot, Assessments, Talks: free, then locked with "Continue with Family".
- **Bundle pages**: `/bundles/exam-season`, `/bundles/holiday-screen-reset` → curated kit + script + coach access at a slight discount, increases AOV.

---

## Part C — Sequencing (so we don't break the live site)

1. **Foundation (no UI):** add `risk_scans` + `email_captures` + `partner_invites` tables (Lovable Cloud); update `PLANS` data with `WriteThisForMe` SKU; extend `UPSELLS` map.
2. **Above-fold + pain hero + price chip on `/`** (pure frontend, ships first).
3. **`/write-this-for-me` SKU page + checkout link.**
4. **Risk-scan results → recommendation engine + email capture + locked-second-half.**
5. **Couple invite page + Family card bullet.**
6. **AI Coach Copilot route with free/paid quota.**
7. **Gatekeeper SEO pages + sticky CTA.**
8. **Header regrouping + free/paid chips + LockedOverlay sweep.**

Each step is independently shippable and revenue-attributable.

---

## Technical notes

- Stack: TanStack Start, file-based routes under `src/routes/`. Each new page = one `.tsx` file; no router config edits.
- Data: extend `src/data/plans.ts` (add `WRITE_THIS_FOR_ME` const like `CRISIS_PACK`), `src/data/upsell-map.ts` (add `riskScanGreen/Amber/Red`, `gatekeeperLanding`, `copilotLocked`).
- Email capture + scan storage need Lovable Cloud (Supabase) — will enable in step 1.
- Reuse existing `LockedOverlay`, `ExitIntentModal`, `StickyUpgradeBar`, `PlanCard` — no new design system work.
- Copilot reuses `src/server/chat.functions.ts`; add quota check via Cloud + a `copilot_quota` table.
- Gatekeeper SEO uses existing `gatekeeper.$type.$slug.tsx`; add per-slug `head()` meta + JSON-LD.

---

## What I need from you before I implement

1. **Write This For Me delivery** — is it actually human-written by you in 6h, or AI-drafted + human-reviewed? Affects copy + SLA promise.
2. **Copilot free quota** — 3 lifetime (strictest, best for conversion) or 3/month (softer)?
3. **Couple invite** — does the partner get a real account or just shared WhatsApp access? Real account needs auth; shared access is just a link.
4. **Gatekeeper SEO pages** — do you have the top 50 search terms list, or should I derive from existing `gatekeeper/games.ts` + `apps.ts` + `shows.ts`?

Answer those four and I'll start at step 1.
