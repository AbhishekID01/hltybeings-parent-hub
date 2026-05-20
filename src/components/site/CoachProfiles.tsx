import { Clock, Languages, GraduationCap, Heart } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

type Coach = {
  initials: string;
  name: string;
  role: string;
  experience: string;
  languages: string;
  hours: string;
  specialty: string;
  tone: "primary" | "mint" | "berry";
};

const COACHES: Coach[] = [
  {
    initials: "DR",
    name: "Dr. Ritu Sharma",
    role: "Lead parent coach · Ex-school counsellor",
    experience: "12+ yrs · 800+ families",
    languages: "Hindi, English, Punjabi",
    hours: "Replies within 2 hrs · 9am–9pm IST",
    specialty: "Tween phone & social-media transitions (ages 9–13)",
    tone: "primary",
  },
  {
    initials: "AK",
    name: "Arjun Kapoor, M.A.",
    role: "Gaming-behaviour specialist",
    experience: "8 yrs · 500+ teen cases",
    languages: "English, Hindi, Marathi",
    hours: "Same-day reply · 10am–10pm IST",
    specialty: "BGMI / Free Fire / Roblox over-use & reset plans",
    tone: "berry",
  },
  {
    initials: "SN",
    name: "Sneha Nair, M.Sc. Psych",
    role: "Family-systems coach",
    experience: "10 yrs · multi-child households",
    languages: "English, Tamil, Malayalam",
    hours: "Replies within 4 hrs · 9am–7pm IST",
    specialty: "Joint-family rules, sibling differences, post-incident recovery",
    tone: "mint",
  },
];

const TONE_BG: Record<Coach["tone"], string> = {
  primary: "bg-primary-soft border-primary/20",
  mint: "bg-mint/25 border-mint/40",
  berry: "bg-berry/10 border-berry/30",
};

const TONE_AVATAR: Record<Coach["tone"], string> = {
  primary: "bg-primary text-primary-foreground",
  mint: "bg-mint-foreground text-mint",
  berry: "bg-berry text-berry-foreground",
};

export function CoachProfiles({
  eyebrow = "Meet the humans",
  title,
  description = "Family+ pairs you with one of these coaches. No bots, no scripts — real Indian parenting expertise.",
  bgClassName = "bg-card",
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  bgClassName?: string;
}) {
  return (
    <section className={bgClassName}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow={eyebrow}
          eyebrowTone="berry"
          title={
            title ?? (
              <>
                Your coach is a <span className="text-brand-gradient">trained human</span>, not a chatbot
              </>
            )
          }
          description={description}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {COACHES.map((c, i) => (
            <Reveal key={c.name} delay={i * 80}>
              <article
                className={`flex h-full flex-col gap-4 rounded-3xl border-2 p-6 shadow-pop ${TONE_BG[c.tone]}`}
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className={`inline-flex size-14 items-center justify-center rounded-full font-display text-lg font-bold ${TONE_AVATAR[c.tone]}`}
                  >
                    {c.initials}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight text-foreground">
                      {c.name}
                    </p>
                    <p className="text-xs font-semibold text-muted-foreground">{c.role}</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-2.5 text-sm text-foreground/85">
                  <li className="flex items-start gap-2">
                    <GraduationCap className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{c.experience}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Languages className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{c.languages}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{c.hours}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Heart className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span className="font-semibold">{c.specialty}</span>
                  </li>
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          You'll be matched with the coach who best fits your child's age and your concern. Not happy? Switch any time.
        </p>
      </div>
    </section>
  );
}
