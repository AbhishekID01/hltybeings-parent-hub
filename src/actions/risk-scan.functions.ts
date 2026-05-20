import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const RiskScanInput = z.object({
  childAge: z.number().int().min(3).max(20),
  childGender: z.enum(["boy", "girl", "other", "prefer_not_say"]).optional(),
  weekdayHours: z.number().min(0).max(24),
  weekendHours: z.number().min(0).max(24),
  platforms: z.array(z.string().max(40)).max(20),
  topConcerns: z.array(z.string().max(60)).max(15),
  observedSymptoms: z.array(z.string().max(60)).max(15),
  notes: z.string().max(800).optional(),
});

export type RiskScanInputT = z.infer<typeof RiskScanInput>;

export type RiskScanResult = {
  score: number; // 0-100, higher = more concern
  band: "Green" | "Amber" | "Red";
  headline: string;
  summary: string;
  topRisks: { title: string; why: string }[];
  actions: { title: string; how: string; whenToStart: string }[];
  watchFor: string[];
};

const tool = {
  type: "function" as const,
  function: {
    name: "deliver_risk_scan",
    description:
      "Return a personalised digital-wellness risk scan for an Indian family, with a 0-100 score, a traffic-light band, top risks, and exactly 3 concrete next actions parents can start this week.",
    parameters: {
      type: "object",
      properties: {
        score: {
          type: "integer",
          minimum: 0,
          maximum: 100,
          description: "Overall risk 0-100. Higher = more concern.",
        },
        band: { type: "string", enum: ["Green", "Amber", "Red"] },
        headline: { type: "string", description: "One short sentence (max 80 chars)." },
        summary: {
          type: "string",
          description:
            "2-3 sentences in warm, parent-friendly Indian English. No jargon, no scolding.",
        },
        topRisks: {
          type: "array",
          minItems: 2,
          maxItems: 4,
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              why: { type: "string", description: "1 sentence on why this risk applies to THIS child." },
            },
            required: ["title", "why"],
            additionalProperties: false,
          },
        },
        actions: {
          type: "array",
          minItems: 3,
          maxItems: 3,
          description: "Exactly 3 concrete next actions, ordered by impact.",
          items: {
            type: "object",
            properties: {
              title: { type: "string", description: "Imperative, ≤8 words." },
              how: { type: "string", description: "1-2 sentences explaining how to do it." },
              whenToStart: {
                type: "string",
                description: "When to start: 'Tonight', 'Tomorrow morning', 'This weekend', etc.",
              },
            },
            required: ["title", "how", "whenToStart"],
            additionalProperties: false,
          },
        },
        watchFor: {
          type: "array",
          minItems: 2,
          maxItems: 4,
          items: { type: "string", description: "Early warning signs to monitor." },
        },
      },
      required: ["score", "band", "headline", "summary", "topRisks", "actions", "watchFor"],
      additionalProperties: false,
    },
  },
};

const SYSTEM_PROMPT = `You are a paediatric digital-wellness coach for HLTYBeings, helping Indian families with kids' gaming, screen-time and online safety.

Rules:
- Be warm, specific, non-judgemental. Never shame the parent.
- Use simple Indian English.
- Tailor everything to the child's age, hours and concerns provided.
- Score 0-33 = Green (healthy), 34-66 = Amber (watch), 67-100 = Red (act now).
- The 3 actions must be concrete, doable this week, and not generic advice.
- Always call the deliver_risk_scan tool. Never reply in plain text.`;

export const runRiskScan = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => RiskScanInput.parse(data))
  .handler(async ({ data }): Promise<RiskScanResult> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      throw new Error("AI service is not configured. Please try again later.");
    }

    const userMsg = `Child profile:
- Age: ${data.childAge}
- Gender: ${data.childGender ?? "not shared"}
- Screen-time on weekdays: ${data.weekdayHours} hrs/day
- Screen-time on weekends: ${data.weekendHours} hrs/day
- Main platforms: ${data.platforms.join(", ") || "not shared"}
- Parent's top concerns: ${data.topConcerns.join(", ") || "general balance"}
- Symptoms observed: ${data.observedSymptoms.join(", ") || "none flagged"}
- Extra context from parent: ${data.notes?.trim() || "none"}

Generate the personalised risk scan now.`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMsg },
        ],
        tools: [tool],
        tool_choice: { type: "function", function: { name: "deliver_risk_scan" } },
      }),
    });

    if (res.status === 429) {
      throw new Error("We're getting a lot of scans right now. Please retry in a minute.");
    }
    if (res.status === 402) {
      throw new Error("AI credits exhausted. Please contact the team.");
    }
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      console.error("Risk scan AI error", res.status, t);
      throw new Error("Couldn't generate the scan. Please try again.");
    }

    const json = (await res.json()) as {
      choices?: { message?: { tool_calls?: { function?: { arguments?: string } }[] } }[];
    };
    const args = json.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
    if (!args) {
      throw new Error("AI returned an unexpected response. Please retry.");
    }
    const parsed = JSON.parse(args) as RiskScanResult;
    // Clamp score defensively
    parsed.score = Math.max(0, Math.min(100, Math.round(parsed.score)));
    return parsed;
  });
