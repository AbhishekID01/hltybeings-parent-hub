import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { MessageSquare, Send, Sparkles, ShieldAlert, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { askCoach, type AskResult } from "@/actions/chat.functions";

const STORAGE_KEY = "hb_ask_chat_v1";
const FREE_LIMIT = 5;
const COUNT_KEY = "hb_ask_chat_count_v1"; // {date: 'YYYY-MM-DD', n: number}

type Msg = { role: "user" | "assistant"; content: string; meta?: AskResult };

const SUGGESTIONS = [
  "My 11-year-old won't put the phone down. Where do I start?",
  "Is BGMI okay for my 13-year-old son?",
  "He saw a Squid Game challenge at school — what do I do tonight?",
  "How do I talk about online predators without scaring her?",
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readCount(): number {
  try {
    const raw = localStorage.getItem(COUNT_KEY);
    if (!raw) return 0;
    const v = JSON.parse(raw) as { date: string; n: number };
    return v.date === todayKey() ? v.n : 0;
  } catch {
    return 0;
  }
}

function writeCount(n: number) {
  try {
    localStorage.setItem(COUNT_KEY, JSON.stringify({ date: todayKey(), n }));
  } catch {
    /* ignore */
  }
}

export function AskChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usedToday, setUsedToday] = useState(0);
  const ask = useServerFn(askCoach);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load history + count
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMessages(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setUsedToday(readCount());
  }, []);

  // Persist last 10 turns
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-10)));
    } catch {
      /* ignore */
    }
  }, [messages]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const overLimit = usedToday >= FREE_LIMIT;

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    if (overLimit) return;

    setError(null);
    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const result = await ask({
        data: {
          messages: next.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        },
      });
      const newCount = usedToday + 1;
      setUsedToday(newCount);
      writeCount(newCount);
      setMessages([
        ...next,
        { role: "assistant", content: result.answer, meta: result },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([]);
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }

  return (
    <>
      {/* Floating launcher — bottom-right, distinct from WhatsApp.
          On mobile we sit above the StickyUpgradeBar / CrisisHelpBanner. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask HLTYBeings — try our coach in chat"
        className="group fixed bottom-24 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground shadow-pop transition-all hover:-translate-y-0.5 hover:shadow-lg sm:bottom-6 sm:right-6"
      >
        <Sparkles className="size-5" />
        <span className="hidden sm:inline">Ask HLTYBeings</span>
        <span className="sm:hidden">Ask</span>
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
        >
          <SheetHeader className="border-b border-border/60 bg-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <SheetTitle className="flex items-center gap-2 font-display text-lg">
                  <Sparkles className="size-5 text-primary" /> Ask HLTYBeings
                </SheetTitle>
                <SheetDescription className="mt-1 text-xs">
                  A coach companion — not a therapist. Free: {Math.max(0, FREE_LIMIT - usedToday)} of {FREE_LIMIT} questions left today.
                </SheetDescription>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>
          </SheetHeader>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-background p-4">
            {messages.length === 0 && (
              <div>
                <p className="text-sm text-foreground">
                  Hi 👋 I can help with gaming, screens, slang, online safety,
                  Gatekeeper ratings — anything HLTYBeings covers.
                </p>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Try one of these
                </p>
                <ul className="mt-2 space-y-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => send(s)}
                        className="w-full rounded-2xl border-2 border-border/60 bg-card p-3 text-left text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-pop"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {messages.map((m, i) => (
              <MessageBubble key={i} msg={m} onClose={() => setOpen(false)} />
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-sm bg-card px-3.5 py-2.5 text-sm text-muted-foreground shadow-sm">
                  Thinking…
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-2xl border-2 border-risk-5/40 bg-risk-5/10 p-3 text-xs text-foreground">
                {error}
              </div>
            )}

            {overLimit && (
              <div className="rounded-2xl border-2 border-primary/30 bg-primary-soft p-4">
                <p className="text-sm font-bold text-foreground">
                  You've used today's free questions.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  For unlimited Q&A and a real coach on WhatsApp, upgrade to Family+.
                </p>
                <Button asChild size="sm" className="mt-3 rounded-full">
                  <Link to="/plans" onClick={() => setOpen(false)}>
                    See plans <ArrowRight className="ml-1 size-3.5" />
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            className="border-t border-border/60 bg-card p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder={overLimit ? "Daily free limit reached" : "Ask anything…"}
                rows={1}
                disabled={overLimit || loading}
                className="flex-1 resize-none rounded-2xl border-2 border-border/60 bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/40 disabled:opacity-60"
                style={{ maxHeight: 120 }}
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || loading || overLimit}
                className="rounded-full"
                aria-label="Send"
              >
                <Send className="size-4" />
              </Button>
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              <ShieldAlert className="mr-1 inline size-3" />
              For emergencies use the Crisis Pack or call iCall +91 9152987821 / Childline 1098.
            </p>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}

function MessageBubble({ msg, onClose }: { msg: Msg; onClose: () => void }) {
  const isUser = msg.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground shadow-sm">
          {msg.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm">
        {msg.meta?.safetyEscalation && (
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-risk-5/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-risk-5">
            <ShieldAlert className="size-3" /> Safety note
          </div>
        )}
        <div className="prose prose-sm max-w-none [&_a]:text-primary [&_p]:my-1.5 [&_ul]:my-1.5 [&_ol]:my-1.5">
          <ReactMarkdown>{msg.content}</ReactMarkdown>
        </div>
      </div>

      {msg.meta?.related && msg.meta.related.length > 0 && (
        <div className="ml-1 flex flex-wrap gap-1.5">
          {msg.meta.related.map((r) => (
            <Link
              key={r.href}
              to={r.href}
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background px-2.5 py-1 text-[11px] font-bold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <MessageSquare className="size-3" />
              {r.title}
            </Link>
          ))}
        </div>
      )}

      {msg.meta?.nextStep && (
        <Link
          to={msg.meta.nextStep.href}
          onClick={onClose}
          className="ml-1 inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline"
        >
          {msg.meta.nextStep.label} <ArrowRight className="size-3" />
        </Link>
      )}
    </div>
  );
}

