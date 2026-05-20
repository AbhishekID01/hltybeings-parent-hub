import { useEffect, useState } from "react";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

/**
 * Static, screenshot-style sample of a real WhatsApp coaching exchange.
 * Uses a step-based sequence to create a flawless, infinite looping animation.
 */
export function SampleWhatsAppCard() {
  // Sequence steps:
  // 0: Empty/Resetting
  // 1: Show parent's first message
  // 2: Show coach typing indicator
  // 3: Show coach's main reply
  // 4: Show parent saying "script"
  // 5: Show coach final confirmation
  const [step, setStep] = useState(1);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    switch (step) {
      case 0: // Reset state, wait a brief moment, then start
        timer = setTimeout(() => setStep(1), 500);
        break;
      case 1: // Parent message shown, start typing quickly
        timer = setTimeout(() => setStep(2), 800);
        break;
      case 2: // Typing indicator shows for 2 seconds
        timer = setTimeout(() => setStep(3), 2200);
        break;
      case 3: // Coach reply shown, wait for parent to ask for script
        timer = setTimeout(() => setStep(4), 2800);
        break;
      case 4: // Parent asks for script, coach sends final response
        timer = setTimeout(() => setStep(5), 1200);
        break;
      case 5: // Final message shown, let the user read it before resetting
        timer = setTimeout(() => setStep(0), 4500);
        break;
    }

    return () => clearTimeout(timer);
  }, [step]);

  // Ambient background animation
  const glowVariants = {
    animate: {
      scale: [1, 1.05, 0.95, 1],
      x: [0, 10, -10, 0],
      y: [0, -10, 10, 0],
      transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <div className="relative perspective-1000">
      {/* Background Glow */}
      <motion.div
        variants={glowVariants}
        animate="animate"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-mint/40 via-sky/30 to-primary-soft blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Chat Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{
          rotateX: 1,
          rotateY: -1,
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.08)",
        }}
        transition={{ duration: 0.8, type: "spring", stiffness: 300, damping: 25 }}
        className="overflow-hidden rounded-[1.75rem] border-2 border-border/60 bg-card shadow-pop will-change-transform"
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border/60 bg-[oklch(0.32_0.06_155)] px-4 py-3 text-white">
          <span className="grid size-9 place-items-center rounded-full bg-white/15 font-display text-sm font-bold">
            HB
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold">HLTYBeings Coach</p>
            <p className="text-[11px] opacity-80">online · replies in &lt; 2 hrs</p>
          </div>
          <MessageCircle className="size-4 opacity-70" />
        </div>

        {/* Messages Area - Fixed height to prevent jumping when resetting */}
        <div className="bg-[oklch(0.97_0.02_90)] p-4 min-h-[380px] flex flex-col gap-3">
          <AnimatePresence>
            {/* Step 1: Parent Query */}
            {step >= 1 && (
              <Bubble key="msg-1" side="parent">
                My son saw a Squid Game challenge clip at school. He's 10. He won't stop talking about it. What do I do tonight?
              </Bubble>
            )}

            {/* Step 2: Typing Indicator */}
            {step === 2 && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              >
                <Bubble side="coach">
                  <div className="flex items-center gap-1 py-1 px-1">
                    <motion.span
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="size-1.5 rounded-full bg-foreground/40"
                    />
                    <motion.span
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                      className="size-1.5 rounded-full bg-foreground/40"
                    />
                    <motion.span
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                      className="size-1.5 rounded-full bg-foreground/40"
                    />
                  </div>
                </Bubble>
              </motion.div>
            )}

            {/* Step 3: Coach Main Reply */}
            {step >= 3 && (
              <Bubble key="msg-2" side="coach">
                <p className="font-semibold">
                  Totally hear you. Don't ban — decode. Try this tonight, in this order:
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-5">
                  <li>
                    <strong>Curiosity, not lecture:</strong> "Show me what you saw — I want to understand."
                  </li>
                  <li>
                    <strong>Name the trick:</strong> "These videos are designed to shock so you'll watch more. That's the game."
                  </li>
                  <li>
                    <strong>Replace, don't remove:</strong> Plan one off-screen thing for tomorrow he'll genuinely look forward to.
                  </li>
                </ol>
                <p className="mt-2 text-xs opacity-75">
                  Want the full script + what to say if he saw the violent bits? Reply <span className="font-bold">script</span>.
                </p>
              </Bubble>
            )}

            {/* Step 4: Parent requests script */}
            {step >= 4 && (
              <Bubble key="msg-3" side="parent">
                script
              </Bubble>
            )}

            {/* Step 5: Coach final response */}
            {step >= 5 && (
              <Bubble key="msg-4" side="coach" small>
                Sending — 4 messages, 90-second read. ✅
              </Bubble>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col gap-3 border-t border-border/60 bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" />
            HLTYBeings is a parent coach, not a therapist. Crisis? See <a href="/crisis-pack" className="font-bold text-primary underline">Crisis Pack</a>.
          </p>
          <WhatsAppButton size="sm" label="Try this on WhatsApp" className="shrink-0" />
        </motion.div>
      </motion.div>
    </div>
  );
}

// Helper Components
interface BubbleProps {
  side: "parent" | "coach";
  children: React.ReactNode;
  small?: boolean;
}

function Bubble({ side, children, small = false }: BubbleProps) {
  const isCoach = side === "coach";

  return (
    <div className={`flex ${isCoach ? "justify-start" : "justify-end"}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: isCoach ? -15 : 15, y: 10 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={[
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm origin-bottom will-change-transform",
          isCoach
            ? "rounded-tl-sm bg-card text-foreground"
            : "rounded-tr-sm bg-[oklch(0.88_0.13_150)] text-[oklch(0.22_0.05_155)]",
          small ? "text-xs" : "",
        ].join(" ")}
      >
        {children}
      </motion.div>
    </div>
  );
}