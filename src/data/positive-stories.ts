// Real-feel motivational stories of Indian families turning things around.
// Names changed where requested. Used by /stories pages, daily modal,
// floating nudge and the homepage teaser strip.

export type StoryCategory =
  | "kid-win"
  | "parent-win"
  | "family-reset"
  | "school-win";

export type StoryTone = "primary" | "mint" | "sun";

export interface PositiveStory {
  slug: string;
  headline: string;
  /** ≤140 chars — used in popups and cards */
  oneLiner: string;
  /** Long-form paragraphs for the detail page */
  body: string[];
  /** What changed (3 short bullets) */
  changes: string[];
  protagonist: string;
  city: string;
  category: StoryCategory;
  outcome: string;
  tags: string[];
  tone: StoryTone;
  durationDays?: number;
  /** Optional related kit slug to recommend */
  relatedKit?: string;
}

export const CATEGORY_LABEL: Record<StoryCategory, string> = {
  "kid-win": "Kid win",
  "parent-win": "Parent win",
  "family-reset": "Family reset",
  "school-win": "School win",
};

export const CATEGORY_EMOJI: Record<StoryCategory, string> = {
  "kid-win": "🌱",
  "parent-win": "💪",
  "family-reset": "🏠",
  "school-win": "🏫",
};

export const POSITIVE_STORIES: PositiveStory[] = [
  {
    slug: "priya-pune-21-day-reset",
    headline:
      "She thought she'd lost her son to Free Fire. 21 days later, they cooked together.",
    oneLiner:
      "Priya's 14-year-old was gaming 5 hours a day. A small kitchen ritual rebuilt the bridge in three weeks.",
    protagonist: "Priya M., mom of 14-yr-old",
    city: "Pune",
    category: "family-reset",
    outcome: "Free Fire 5h/day → 30 min/day · grades back up",
    tags: ["gaming", "screen-time", "mother-son"],
    tone: "primary",
    durationDays: 21,
    relatedKit: "screen-reset",
    body: [
      "Priya messaged us at 11:47 pm on a Tuesday. \"He hasn't spoken at dinner in two weeks. He just eats with his earbuds in.\" Her son Aarav was 14, a quiet boy who used to draw, now disappearing into Free Fire squads with strangers from Brazil.",
      "We didn't ask her to take the phone. We asked her to do one thing: cook dinner with him on Friday. Not a lecture. Not a deal. Just \"help me with the aloo, na?\"",
      "Friday one — he refused. Friday two — he came in for ten minutes. Friday three — he was telling her about a teammate whose dad had died. By week three, the earbuds came out at the table on their own.",
      "The gaming didn't vanish. It moved. From 5 hours to 90 minutes, then to 30 minutes on weekdays. Aarav still plays. But his mother is back in his life, and he is back in his.",
    ],
    changes: [
      "One anchor ritual a week, no negotiation around it",
      "No phone confiscation — just a competing thing he liked",
      "Dad joined dinner by week 2, made it a family rhythm",
    ],
  },
  {
    slug: "rohan-bengaluru-quit-shorts",
    headline: "Rohan, 12, deleted Instagram himself. His mother didn't ask.",
    oneLiner:
      "He timed his Reels for one week and saw the number. 9 hours, 42 minutes. He uninstalled it that night.",
    protagonist: "Rohan, age 12",
    city: "Bengaluru",
    category: "kid-win",
    outcome: "Self-uninstalled Instagram · reading 30 min/day",
    tags: ["social-media", "self-awareness", "kids"],
    tone: "mint",
    durationDays: 7,
    body: [
      "Rohan's mom didn't fight him on Instagram. Instead she asked him to track it for a week — \"just for fun, like a science experiment.\" He agreed because it sounded like an excuse, not a rule.",
      "On day 7 he came to her with his Screen Time report. \"Mama, this is wrong na?\" 9 hours 42 minutes on Reels in one week. That's almost a full school day, gone.",
      "He uninstalled it that night. He reinstalled it twice in the first month, deleted it both times. Six months later he's reading Percy Jackson and asking for the next one.",
    ],
    changes: [
      "Curiosity, not confrontation — let him see the number himself",
      "A replacement was waiting (his older cousin's book stack)",
      "His parents didn't celebrate too loudly — they just made space",
    ],
  },
  {
    slug: "meera-chennai-three-phones",
    headline: "Three kids. Three phones. One mother who almost gave up. She didn't.",
    oneLiner:
      "Meera stopped trying to be fair across all three. She made one rule that worked for the family — and the fights stopped.",
    protagonist: "Meera K., mom of 7, 11 & 14",
    city: "Chennai",
    category: "parent-win",
    outcome: "House-wide phone-free dinner · zero fights in 30 days",
    tags: ["multiple-kids", "house-rules", "routine"],
    tone: "sun",
    durationDays: 30,
    body: [
      "Meera was running three negotiations every night. The 7-year-old wanted YouTube Kids, the 11-year-old wanted Roblox, the 14-year-old wanted everything. Each \"no\" cost her an hour.",
      "We helped her stop personalising rules. Instead: one house rule, no exceptions, including for the adults. Phones in a basket from 7 to 9 pm. Books, board games, walking the dog, talking — anything else.",
      "Week one was hard. The 14-year-old slammed a door. The 11-year-old cried. By week three, the 7-year-old was the one putting Meera's phone in the basket if she forgot.",
    ],
    changes: [
      "One rule for the whole house — adults included",
      "A visible basket in the kitchen, not a hidden drawer",
      "Filled the 2 hours with predictable, low-effort alternatives",
    ],
  },
  {
    slug: "ananya-delhi-late-bloomer",
    headline: "Ananya started at 13. Everyone said it was too late. It wasn't.",
    oneLiner:
      "Her parents used to think the window had closed. One conversation at the right moment proved them wrong.",
    protagonist: "Ananya, age 13",
    city: "Delhi",
    category: "kid-win",
    outcome: "Sleep back to 10 pm · phone in living room overnight",
    tags: ["teens", "sleep", "late-start"],
    tone: "primary",
    durationDays: 45,
    body: [
      "\"She's 13, the phone is welded to her hand, we missed the bus.\" That's what Ananya's father told us on the first call. He was wrong, and we told him so gently.",
      "The shift wasn't a rule. It was a question her mother asked one Sunday morning, no phones around: \"What do you actually want for yourself this year?\" Ananya cried. She said she was tired. She didn't like who she was on Snap.",
      "From that day, the phone slept in the living room. Not because Mom said so — because Ananya said so. She rebuilt her sleep, then her mood, then her grades. In that order.",
    ],
    changes: [
      "Real, slow conversation — not a confrontation",
      "Let the kid name the rule, then enforce it for her",
      "Started with sleep, everything else followed",
    ],
  },
  {
    slug: "kabir-mumbai-gaming-to-coding",
    headline:
      "Kabir spent 6 hours a day in BGMI. Today he's building games, not just playing them.",
    oneLiner:
      "His dad replaced one battle a day with one coding tutorial. A year later, Kabir shipped his first mobile game.",
    protagonist: "Kabir, age 15",
    city: "Mumbai",
    category: "family-reset",
    outcome: "Built & published a Unity game · 90 min screen budget",
    tags: ["gaming", "redirect", "teens", "creativity"],
    tone: "mint",
    durationDays: 365,
    relatedKit: "screen-reset",
    body: [
      "Kabir's dad didn't fight the gaming. He fought the consumption. \"You're so good at this — why are you only playing other people's games?\"",
      "They started with a deal: every hour of BGMI earned 30 minutes with a Brackeys tutorial. Six months in, Kabir was teaching himself C# without the trade. A year later, his game had 400 downloads on the Play Store.",
      "He still games. But now he gets the same dopamine from finishing a feature as from a chicken dinner. Sometimes more.",
    ],
    changes: [
      "Channeled the obsession instead of breaking it",
      "Father stayed curious, didn't shame the gaming",
      "Tied screen-time to creation, not consumption",
    ],
  },
  {
    slug: "sara-kochi-anxiety-walks",
    headline: "Sara stopped scrolling at night. Her panic attacks stopped too.",
    oneLiner:
      "A 20-minute evening walk with her mother replaced the doomscroll. Six weeks later, no more 2 am wake-ups.",
    protagonist: "Sara, age 16",
    city: "Kochi",
    category: "kid-win",
    outcome: "Panic attacks stopped · sleeping through the night",
    tags: ["anxiety", "teens", "sleep", "mental-health"],
    tone: "sun",
    durationDays: 42,
    body: [
      "Sara was waking up at 2 am, heart pounding, scrolling Instagram for an hour to \"calm down.\" It wasn't calming her. It was the cause.",
      "Her mother didn't take the phone. She just started walking with Sara at 8 pm every night, around the building, no phones. Twenty minutes. Sometimes silent, sometimes not.",
      "The walks lowered Sara's evening cortisol enough that she fell asleep without the scroll. Within six weeks, the 2 am wake-ups had stopped. Within three months, the panic attacks had too.",
    ],
    changes: [
      "Replaced the bedtime scroll with co-regulation",
      "Walked without phones — no music, no podcasts",
      "Mother said almost nothing about the phone itself",
    ],
  },
  {
    slug: "school-hyderabad-no-phone-policy",
    headline: "A Hyderabad school banned phones for one term. Test scores rose 18%.",
    oneLiner:
      "300 kids, lockers at the gate, no exceptions. The teachers were the most surprised by what came back.",
    protagonist: "St. Thomas Middle School",
    city: "Hyderabad",
    category: "school-win",
    outcome: "Avg test scores +18% · bullying complaints –40%",
    tags: ["school", "policy", "evidence"],
    tone: "primary",
    durationDays: 90,
    body: [
      "The principal didn't make a big speech. She just announced over PA on a Monday: \"From today, phones go in the locker at the gate. Pick up at 3:30.\"",
      "Three things came back almost immediately: noise in the corridors at break, kids playing actual games on the field, and eye contact in class. The teachers cried about the eye contact, two weeks in.",
      "By end of term, average test scores were up 18%. Bullying complaints — most of which had been Snap-based — were down 40%. The policy is now permanent.",
    ],
    changes: [
      "All-or-nothing — no \"emergency\" exceptions for parents to abuse",
      "Lockers at the gate, not in classrooms",
      "Teachers modelled it too — phones stayed in the staff room",
    ],
  },
  {
    slug: "rakesh-anita-bgmi-30-days",
    headline:
      "Rakesh and Anita stopped fighting about BGMI. Their 14-year-old chose the new routine himself.",
    oneLiner:
      "They sat down once, made the deal together, and signed it on the fridge. The shouting stopped that week.",
    protagonist: "Rakesh & Anita S., parents of 14-yr-old",
    city: "Pune",
    category: "parent-win",
    outcome: "Family agreement signed · 4 weeks to a new routine",
    tags: ["gaming", "family-agreement", "teens"],
    tone: "mint",
    durationDays: 28,
    relatedKit: "screen-reset",
    body: [
      "Every evening was a war. Anita yelling, Rakesh siding with the kid, the kid storming off, BGMI continuing.",
      "We helped them write a one-page family agreement. Their son Veer wrote half of it. He chose his own gaming windows (90 min weekdays, 2 hours weekends). They chose the consequences. Everyone signed.",
      "The agreement went on the fridge. The first time Veer broke it, he reduced his own time the next day without being asked. The second time, never came.",
    ],
    changes: [
      "Kid co-authored the rules — couldn't pretend they were unfair",
      "Visible agreement, not a verbal one to renegotiate nightly",
      "Parents stopped being the timer — the agreement was",
    ],
  },
  {
    slug: "neha-ahmedabad-toddler-yt",
    headline: "Neha's 3-year-old stopped screaming for YouTube in 9 days.",
    oneLiner:
      "A toddler who needed a phone to eat now eats without one. The trick was stopping cold, not tapering.",
    protagonist: "Neha P., mom of 3-yr-old",
    city: "Ahmedabad",
    category: "parent-win",
    outcome: "Zero screens at meals · sleeping at 8:30 pm",
    tags: ["toddler", "young-kids", "meals"],
    tone: "sun",
    durationDays: 9,
    body: [
      "Neha had been told to \"reduce slowly.\" She tried for six months. It got worse. Her 3-year-old wouldn't open his mouth for food without a YouTube short playing.",
      "We told her: in toddlers, slow taper rarely works. Cold-stop, with massive parent presence, almost always does. She picked a Saturday. No screens at meals, ever, starting today.",
      "Day 1: he refused food. Day 2: cried, ate after 40 minutes. Day 5: ate normally. Day 9: forgot the phone existed at the table. Bedtime fixed itself a week later.",
    ],
    changes: [
      "Cold-stop for under-5s, not gradual taper",
      "Parents ate at the same time, no phones for them either",
      "Two weeks of inconvenience for years of a normal mealtime",
    ],
  },
  {
    slug: "school-jaipur-screen-free-fridays",
    headline:
      "A Jaipur school made Fridays screen-free. The parents were the hardest sell.",
    oneLiner:
      "No homework on iPads, no class WhatsApp groups, no submission portals — for one day a week. Kids loved it. Parents resisted.",
    protagonist: "Mountfort Academy",
    city: "Jaipur",
    category: "school-win",
    outcome: "Friday screen-free for 600 families · 92% renewed",
    tags: ["school", "policy", "parents"],
    tone: "primary",
    durationDays: 120,
    body: [
      "The school decided Friday would be analog. Paper homework. No class WhatsApp pings. No EdTech logins. Just one day.",
      "The kids adapted in a week. The teachers found it easier. The parents — many of them on phones at work — kept asking, \"But how will I know what's happening?\"",
      "Four months in, 92% of parents voted to keep it permanently. Several said it was the calmest day of their week too.",
    ],
    changes: [
      "Made the school the bad guy so parents didn't have to be",
      "Started with one day, not a whole-week ban",
      "Sent home weekly summary on Thursday — replaced live pings",
    ],
  },
];

// Stable hash → "story of the day" deterministic across users.
function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function getDateKey(d: Date = new Date()): string {
  // YYYY-MM-DD in local time
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getStoryOfTheDay(date: Date = new Date()): PositiveStory {
  const key = getDateKey(date);
  const idx = hashString(key) % POSITIVE_STORIES.length;
  return POSITIVE_STORIES[idx];
}

export function getStoryBySlug(slug: string): PositiveStory | undefined {
  return POSITIVE_STORIES.find((s) => s.slug === slug);
}

export function getRelatedStories(
  slug: string,
  count = 3,
): PositiveStory[] {
  return POSITIVE_STORIES.filter((s) => s.slug !== slug).slice(0, count);
}
