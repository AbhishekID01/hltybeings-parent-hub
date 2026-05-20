// Science Library — research-backed explainers in plain language.
export type ScienceCard = {
  id: string;
  topic: "Dopamine" | "Sleep" | "Nutrition" | "Movement" | "Mental Health" | "Brain Development";
  title: string;
  oneLine: string;
  explainer: string;
  evidence: string;
  parentTakeaway: string;
  source: string;
  sourceUrl?: string;
};

export const scienceCards: readonly ScienceCard[] = [
  {
    id: "SCI-001",
    topic: "Dopamine",
    title: "Why short videos feel so hard to stop",
    oneLine: "TikTok-style feeds spike dopamine higher and faster than any natural reward.",
    explainer:
      "Each scroll is an unpredictable reward — the same mechanism that makes slot machines addictive. The brain learns to expect a hit every 8 seconds, which then makes books, conversation and homework feel painfully slow.",
    evidence:
      "Studies show short-form video viewers exhibit reduced grey-matter density in reward-regulation regions and elevated baseline dopamine receptors after just 6 weeks of heavy use.",
    parentTakeaway:
      "Replace, don't restrict. A 20-min phone-free walk + protein meal restores baseline dopamine within 48 hours.",
    source: "NIH / Frontiers in Psychology, 2023",
    sourceUrl: "https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1271662/full",
  },
  {
    id: "SCI-002",
    topic: "Sleep",
    title: "Blue light is not the main bedtime problem",
    oneLine: "Content arousal hurts sleep more than the wavelength of light.",
    explainer:
      "Filters help slightly, but the real issue is that exciting content keeps the sympathetic nervous system on. Cortisol stays elevated, melatonin is suppressed, and falling asleep takes 30+ extra minutes.",
    evidence:
      "Harvard sleep studies show passive video before bed delays sleep onset by ~10 min; active social media use delays it by 30–60 min — independent of the screen filter.",
    parentTakeaway: "Phones out of the bedroom 60 min before lights-out. Books, audio stories, or conversation only.",
    source: "Harvard Medical School Sleep Division",
  },
  {
    id: "SCI-003",
    topic: "Nutrition",
    title: "The gut makes 90% of your child's serotonin",
    oneLine: "Mood follows the microbiome. Ultra-processed snacks shrink it.",
    explainer:
      "Serotonin (calm + happy) is mostly produced in the gut by bacteria that feed on fibre. Sugar, white flour and seed oils starve those bacteria, leading to anxiety, irritability and sugar craving loops.",
    evidence:
      "RCTs on children switching from ultra-processed to whole-food diets for 6 weeks show 30–40% reduction in anxiety and ADHD-like symptoms.",
    parentTakeaway: "One change: swap evening biscuits for curd + fruit + nuts. Watch mood in 14 days.",
    source: "BMJ Nutrition, 2022",
  },
  {
    id: "SCI-004",
    topic: "Movement",
    title: "30 minutes outdoor = 1 hour focused study",
    oneLine: "Movement before study is a cheat code for attention.",
    explainer:
      "Aerobic activity floods the brain with BDNF (brain-derived neurotrophic factor), the molecule that grows new neural connections. Effects last 90–120 minutes.",
    evidence:
      "Naperville school district + multiple meta-analyses show measurable jumps in test scores and working memory after morning PE.",
    parentTakeaway: "Outdoor play before homework — not after. Even 15 min counts.",
    source: "Dr John Ratey, Harvard — 'Spark', 2008",
  },
  {
    id: "SCI-005",
    topic: "Mental Health",
    title: "The teen mental-health curve is real",
    oneLine: "Anxiety and depression in teens doubled from 2010–2020 — globally.",
    explainer:
      "The rise tracks almost exactly with smartphone + social-media adoption. Girls aged 10–14 are the steepest curve. The mechanism is sleep loss + social comparison + reduced face-to-face time.",
    evidence:
      "World Happiness Report 2026 + Jonathan Haidt 'The Anxious Generation' synthesise data from 30+ countries.",
    parentTakeaway:
      "Delay smartphones until 14, social media until 16. The single biggest protective factor is real-world friendships.",
    source: "World Happiness Report, 2026",
    sourceUrl: "https://www.worldhappiness.report/ed/2026/",
  },
  {
    id: "SCI-006",
    topic: "Brain Development",
    title: "The prefrontal cortex isn't done until 25",
    oneLine: "Self-control is a slow-build muscle, not a switch.",
    explainer:
      "The brain region for impulse control, planning and judgement keeps developing into the mid-20s. Expecting an 11-year-old to self-regulate screen time is biologically unfair.",
    evidence: "MRI longitudinal studies (NIH ABCD, n=11,000+ kids) confirm prefrontal myelination continues till 25.",
    parentTakeaway: "External structure (rules, timers, family agreements) is the brain they don't have yet. Be the cortex.",
    source: "NIH ABCD Study",
  },
];
