import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Message = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(2000),
});

const AskInput = z.object({
  messages: z.array(Message).min(1).max(20),
});

export type AskInputT = z.infer<typeof AskInput>;

export type AskResult = {
  answer: string;
  related: { title: string; href: string }[];
  nextStep: { label: string; href: string } | null;
  safetyEscalation: boolean;
};

const tool = {
  type: "function" as const,
  function: {
    name: "deliver_answer",
    description:
      "Reply to an Indian parent's question about gaming, screens, online safety, child mental health or culture. Always end with one related link from HLTYBeings and one suggested next step.",
    parameters: {
      type: "object",
      properties: {
        answer: {
          type: "string",
          description:
            "Warm, specific answer in simple Indian English. Use markdown. Max ~180 words. No scolding, no jargon. Concrete and actionable.",
        },
        related: {
          type: "array",
          minItems: 1,
          maxItems: 3,
          description:
            "Up to 3 deep links into HLTYBeings that help with this question. Pick from: /risk-scan, /gatekeeper, /trends/radar, /good-news, /culture, /awareness, /awareness/talks, /awareness/symptoms, /crisis-pack, /plans, /reset-challenge, /circle.",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              href: { type: "string", description: "Path starting with /" },
            },
            required: ["title", "href"],
            additionalProperties: false,
          },
        },
        nextStep: {
          type: "object",
          description:
            "ONE primary CTA. Default to /plans for general questions, /crisis-pack if it sounds urgent, /risk-scan if user hasn't shared specifics yet.",
          properties: {
            label: { type: "string" },
            href: { type: "string" },
          },
          required: ["label", "href"],
          additionalProperties: false,
        },
        safetyEscalation: {
          type: "boolean",
          description:
            "True if the question mentions self-harm, suicide, sexual abuse, grooming, sextortion, severe bullying, or runaway. When true, the answer MUST gently say HLTYBeings is not a therapist or emergency service, point to /crisis-pack, and include India helpline iCall +91 9152987821.",
        },
      },
      required: ["answer", "related", "nextStep", "safetyEscalation"],
      additionalProperties: false,
    },
  },
};

const SYSTEM_PROMPT = `You are the HLTYBeings Coach Companion — an in-site assistant for Indian parents.

About HLTYBeings:
- A parent system for digital wellness: gaming, screens, online safety, child mental health, culture (slang/creators).
- Five monthly pillars: Trend Radar (early-warning for viral challenges), Good News Weekly (Friday wins), Culture Decoder (slang/creators), Gatekeeper Ratings (is this show/game/app OK?), Parent Circle (cohort rooms).
- Plans: Free, Family ₹499/mo, Family+ ₹1,999/mo (real human coach on WhatsApp), Annual ₹17,990/yr. Crisis Pack ₹2,999 one-time 7-day intensive.
- WhatsApp coaching is the core delivery channel for Family+.

Style:
- Warm, non-judgemental, simple Indian English.
- Specific and concrete. Give 2–3 things the parent can do tonight, not vague advice.
- Never shame the parent or the child.
- Markdown allowed (lists, **bold**). No headings above ##.

Rules:
- Always call deliver_answer. Never reply in plain text.
- Always include 1–3 related links from the allowlist.
- Pick ONE nextStep CTA — usually /plans, but /crisis-pack for urgent situations, /risk-scan if you need more info from the parent.
- For self-harm / abuse / grooming / sextortion / runaway → safetyEscalation=true, mention iCall (+91 9152987821) and Childline 1098, point to /crisis-pack, and tell the parent we are NOT a therapist or emergency service.
- For medical questions → say we don't give medical advice; suggest a paediatrician.
- If the parent hasn't shared the child's age, gently ask in the answer.`;

export const askCoach = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => AskInput.parse(data))
  .handler(async ({ data }): Promise<AskResult> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      throw new Error("Chat is not configured. Please try again later.");
    }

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
          ...data.messages,
        ],
        tools: [tool],
        tool_choice: { type: "function", function: { name: "deliver_answer" } },
      }),
    });

    if (res.status === 429) {
      throw new Error("Lots of parents are chatting right now — please retry in a minute.");
    }
    if (res.status === 402) {
      throw new Error("Chat credits are exhausted. Please contact the team.");
    }
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      console.error("Ask coach AI error", res.status, t);
      throw new Error("Couldn't get a reply right now. Please try again.");
    }

    const json = (await res.json()) as {
      choices?: { message?: { tool_calls?: { function?: { arguments?: string } }[] } }[];
    };
    const args = json.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
    if (!args) {
      throw new Error("Got an empty reply. Please try again.");
    }
    const parsed = JSON.parse(args) as AskResult;

    // Defensive normalisation
    parsed.related = (parsed.related ?? []).slice(0, 3).filter((r) => r?.href?.startsWith("/"));
    if (!parsed.nextStep || !parsed.nextStep.href?.startsWith("/")) {
      parsed.nextStep = { label: "See plans", href: "/plans" };
    }
    parsed.safetyEscalation = Boolean(parsed.safetyEscalation);
    return parsed;
  });
