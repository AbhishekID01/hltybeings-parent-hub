export interface QuizOption {
  label: string;
  score: number; // 0 = healthiest, higher = more concern
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  helper?: string;
  options: QuizOption[];
}

export interface ResultBand {
  min: number; // inclusive 0-100
  max: number; // inclusive
  band: "Green" | "Amber" | "Red";
  headline: string;
  summary: string;
  nextSteps: string[];
}

export interface Quiz {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  audience: string;
  minutes: number;
  questions: QuizQuestion[];
  bands: ResultBand[];
}

// Gaming Health Score — 8 questions, each 0-3, max raw = 24, normalised to 0-100
// Higher score = more concern.
export const GAMING_HEALTH_SCORE: Quiz = {
  id: "gaming-health-score",
  title: "Gaming Health Score",
  subtitle: "8 quick questions. 2 minutes. Get a personalised plan.",
  emoji: "🎮",
  audience: "Parents (about their child)",
  minutes: 2,
  questions: [
    {
      id: "q1",
      prompt: "On an average weekday, how long does your child play video games?",
      options: [
        { label: "Under 30 min", score: 0 },
        { label: "30 min – 1 hr", score: 1 },
        { label: "1 – 2 hrs", score: 2 },
        { label: "More than 2 hrs", score: 3 },
      ],
    },
    {
      id: "q2",
      prompt: "And on a weekend day?",
      options: [
        { label: "Under 1 hr", score: 0 },
        { label: "1 – 2 hrs", score: 1 },
        { label: "2 – 4 hrs", score: 2 },
        { label: "More than 4 hrs", score: 3 },
      ],
    },
    {
      id: "q3",
      prompt: "How does your child react when asked to stop?",
      options: [
        { label: "Stops easily", score: 0 },
        { label: "Negotiates a few minutes", score: 1 },
        { label: "Gets visibly upset", score: 2 },
        { label: "Argues, sulks or refuses", score: 3 },
      ],
    },
    {
      id: "q4",
      prompt: "Has gaming affected sleep in the last month?",
      options: [
        { label: "Not at all", score: 0 },
        { label: "Once or twice", score: 1 },
        { label: "Most weeks", score: 2 },
        { label: "Most nights", score: 3 },
      ],
    },
    {
      id: "q5",
      prompt: "Has it affected school work, homework or focus?",
      options: [
        { label: "No noticeable impact", score: 0 },
        { label: "A little", score: 1 },
        { label: "Clearly yes", score: 2 },
        { label: "Major impact", score: 3 },
      ],
    },
    {
      id: "q6",
      prompt: "How is your child's mood after a long gaming session?",
      options: [
        { label: "Calm / happy", score: 0 },
        { label: "Tired but fine", score: 1 },
        { label: "Irritable", score: 2 },
        { label: "Angry or withdrawn", score: 3 },
      ],
    },
    {
      id: "q7",
      prompt: "Does your child play other than at agreed times (hidden / late-night)?",
      options: [
        { label: "Never", score: 0 },
        { label: "Rarely", score: 1 },
        { label: "Sometimes", score: 2 },
        { label: "Often", score: 3 },
      ],
    },
    {
      id: "q8",
      prompt: "How much non-screen physical activity does your child get on most days?",
      options: [
        { label: "60+ minutes", score: 0 },
        { label: "30 – 60 minutes", score: 1 },
        { label: "Under 30 minutes", score: 2 },
        { label: "Almost none", score: 3 },
      ],
    },
  ],
  bands: [
    {
      min: 0,
      max: 33,
      band: "Green",
      headline: "Healthy balance ✨",
      summary:
        "Your child's gaming sits within a healthy range. Keep doing what's working — and protect the routines that got you here.",
      nextSteps: [
        "Lock in the current bedtime and meal routine — don't drift.",
        "Add one weekly screen-free family activity.",
        "Re-take this quiz in 6 weeks to catch drift early.",
      ],
    },
    {
      min: 34,
      max: 66,
      band: "Amber",
      headline: "Watch zone — small swaps will help",
      summary:
        "There are early signs of imbalance. Two or three small structural changes now will save a much bigger reset later.",
      nextSteps: [
        "Move device chargers out of the bedroom this week.",
        "Try the 7-day Screen-time Reset guide.",
        "Introduce a 'save-point' exit rule before every session.",
      ],
    },
    {
      min: 67,
      max: 100,
      band: "Red",
      headline: "Time for a structured reset",
      summary:
        "Gaming is interfering with sleep, mood or schoolwork. This is fixable — but it needs a plan, not willpower. Start the reset on WhatsApp.",
      nextSteps: [
        "Begin the 7-day Reset guide tomorrow morning, not 'next Monday'.",
        "Print and sign the Family Tech Agreement today.",
        "Send your score on WhatsApp — we'll build a custom 14-day plan.",
      ],
    },
  ],
};

export const QUIZZES: Quiz[] = [GAMING_HEALTH_SCORE];

export const quizById = (id: string) => QUIZZES.find((q) => q.id === id);

export function scoreQuiz(quiz: Quiz, answers: Record<string, number>): { raw: number; normalised: number; band: ResultBand } {
  const raw = Object.values(answers).reduce((sum, v) => sum + v, 0);
  const max = quiz.questions.length * 3;
  const normalised = Math.round((raw / max) * 100);
  const band = quiz.bands.find((b) => normalised >= b.min && normalised <= b.max) ?? quiz.bands[0];
  return { raw, normalised, band };
}
