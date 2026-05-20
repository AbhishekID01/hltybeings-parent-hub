// ============================================================
// TECHSAFE COALITION — Resource Database
// For: HLTYBeings × TechSafe Coalition
// Focus Areas: Responsible Gaming | Tech Misuse
// ============================================================

export type FocusArea = "Responsible Gaming" | "Tech Misuse";
export type ResourceType =
  | "Article"
  | "Guide"
  | "Toolkit"
  | "Research"
  | "Video"
  | "Workshop";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Resource {
  id: string;
  focusArea: FocusArea;
  type: ResourceType;
  title: string;
  description: string;
  audience: string[];
  readTime?: string;
  duration?: string;
  source: string;
  year: number;
  tags: string[];
  whatsappEnabled: boolean;
  whatsappKeyword: string | null;
  difficulty: Difficulty;
  language: string;
  downloadable: boolean;
  fileFormat?: string;
  pages?: number;
  url: string;
}

export interface KeywordFlow {
  keyword: string;
  response: string;
  resourceId: string;
  nudge: string;
}

export interface NudgeCategory {
  name: string;
  theme: string;
  example: string;
}

export interface BotCommand {
  trigger: string;
  response: string;
}

export const TECHSAFE_DATABASE = {
  meta: {
    version: "1.0.0",
    lastUpdated: "2026-04-26",
    totalResources: 36,
    focusAreas: ["Responsible Gaming", "Tech Misuse"] as FocusArea[],
    resourceTypes: [
      "Article",
      "Guide",
      "Toolkit",
      "Research",
      "Video",
      "Workshop",
    ] as ResourceType[],
    whatsappBotNumber: "+91-XXXXXXXXXX",
    coalitionName: "TechSafe Coalition",
    hostedBy: "HLTYBeings",
  },

  resources: [
    // ─────────── RESPONSIBLE GAMING — ARTICLES ───────────
    {
      id: "rg-art-001",
      focusArea: "Responsible Gaming",
      type: "Article",
      title: "What Is Gaming Disorder? An Evidence-Based Overview",
      description:
        "Breaks down WHO's ICD-11 classification of gaming disorder — symptoms, risk factors, prevalence data, and how it differs from healthy gaming. Written for a general audience.",
      audience: ["Parents", "Educators", "General Public"],
      readTime: "8 min",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["gaming disorder", "WHO", "mental health", "awareness"],
      whatsappEnabled: true,
      whatsappKeyword: "gaming disorder",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },
    {
      id: "rg-art-002",
      focusArea: "Responsible Gaming",
      type: "Article",
      title: "Loot Boxes, Dark Patterns & Predatory Design",
      description:
        "How game mechanics like loot boxes, battle passes, and artificial scarcity exploit psychological vulnerabilities — and what regulation exists globally.",
      audience: ["Parents", "Policy Advocates", "Educators"],
      readTime: "10 min",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["dark patterns", "loot boxes", "game design", "regulation"],
      whatsappEnabled: true,
      whatsappKeyword: "dark patterns gaming",
      difficulty: "Intermediate",
      language: "English",
      downloadable: false,
      url: "#",
    },
    {
      id: "rg-art-003",
      focusArea: "Responsible Gaming",
      type: "Article",
      title: "Esports, Burnout & the Competitive Gaming Trap",
      description:
        "How the rise of competitive gaming is creating burnout, chronic stress, and identity crises in young players — and what support structures help.",
      audience: ["Youth", "Coaches", "Parents"],
      readTime: "7 min",
      source: "TechSafe Coalition",
      year: 2024,
      tags: ["esports", "burnout", "youth", "competitive gaming"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },

    // ─────────── RESPONSIBLE GAMING — GUIDES ───────────
    {
      id: "rg-gui-001",
      focusArea: "Responsible Gaming",
      type: "Guide",
      title: "Parent's Complete Guide to Screen Time",
      description:
        "Age-by-age screen time recommendations from WHO, AAP, and ICMR. Includes daily routine templates, conversation starters, and boundary-setting frameworks for families.",
      audience: ["Parents"],
      readTime: "15 min",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["screen time", "parenting", "digital boundaries", "family"],
      whatsappEnabled: true,
      whatsappKeyword: "screen time guide",
      difficulty: "Beginner",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 18,
      url: "#",
    },
    {
      id: "rg-gui-002",
      focusArea: "Responsible Gaming",
      type: "Guide",
      title: "How to Talk to Your Teen About Gaming",
      description:
        "Practical conversation scripts and frameworks for parents to discuss gaming habits without conflict — built on motivational interviewing principles.",
      audience: ["Parents"],
      readTime: "12 min",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["communication", "teens", "parenting", "conversations"],
      whatsappEnabled: true,
      whatsappKeyword: "teen gaming talk",
      difficulty: "Beginner",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 10,
      url: "#",
    },
    {
      id: "rg-gui-003",
      focusArea: "Responsible Gaming",
      type: "Guide",
      title: "Educator's Guide to Gaming in the Classroom",
      description:
        "How to leverage gaming positively for learning while identifying students at risk. Includes referral pathways and PEGI/age-rating explainers.",
      audience: ["Educators"],
      readTime: "20 min",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["education", "classroom", "PEGI", "teachers"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Intermediate",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 24,
      url: "#",
    },

    // ─────────── RESPONSIBLE GAMING — TOOLKITS ───────────
    {
      id: "rg-kit-001",
      focusArea: "Responsible Gaming",
      type: "Toolkit",
      title: "Gaming Wellbeing Toolkit for Schools",
      description:
        "Complete educator pack: 6 lesson plans, printable worksheets, class discussion prompts, a student self-assessment quiz, and a parent letter template. Covers Grades 6–12.",
      audience: ["Educators", "School Counsellors"],
      readTime: "Facilitated: 6 sessions × 45 min",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["schools", "curriculum", "lesson plans", "worksheets"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Intermediate",
      language: "English",
      downloadable: true,
      fileFormat: "ZIP (PDF + DOCX)",
      pages: 52,
      url: "#",
    },
    {
      id: "rg-kit-002",
      focusArea: "Responsible Gaming",
      type: "Toolkit",
      title: "Family Tech Agreement Template",
      description:
        "A co-designed, printable family contract covering device hours, game ratings, online communication rules, and agreed consequences. Available in 4 languages.",
      audience: ["Parents", "Families"],
      readTime: "30 min (to fill out together)",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["family", "agreement", "boundaries", "contract"],
      whatsappEnabled: true,
      whatsappKeyword: "family agreement",
      difficulty: "Beginner",
      language: "English, Hindi, Tamil, Telugu",
      downloadable: true,
      fileFormat: "PDF",
      pages: 4,
      url: "#",
    },
    {
      id: "rg-kit-003",
      focusArea: "Responsible Gaming",
      type: "Toolkit",
      title: "Know When to Pause — Self-Assessment Kit",
      description:
        "A 20-question validated self-assessment for teens and young adults to identify problematic gaming patterns, with a personalised report and next-steps resource list.",
      audience: ["Youth", "Young Adults"],
      readTime: "10 min",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["self-assessment", "quiz", "teens", "personalised"],
      whatsappEnabled: true,
      whatsappKeyword: "gaming check",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },

    // ─────────── RESPONSIBLE GAMING — RESEARCH ───────────
    {
      id: "rg-res-001",
      focusArea: "Responsible Gaming",
      type: "Research",
      title: "Esports & Mental Health: Longitudinal Study (4,000 Players)",
      description:
        "Cambridge-led 3-year study tracking burnout, sleep disruption, and anxiety in competitive gamers vs casual players. Key finding: 6+ hrs/day significantly correlated with depression markers.",
      audience: ["Researchers", "Policy Advocates", "Health Professionals"],
      readTime: "40 min (full paper)",
      source: "Cambridge University Press",
      year: 2023,
      tags: ["research", "esports", "mental health", "longitudinal", "burnout"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Advanced",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 38,
      url: "#",
    },
    {
      id: "rg-res-002",
      focusArea: "Responsible Gaming",
      type: "Research",
      title: "WHO Report: Gaming Disorder Prevalence & Interventions",
      description:
        "WHO's comprehensive review of global gaming disorder prevalence (estimated 3–4% of gamers), effective clinical interventions, and policy recommendations for governments.",
      audience: ["Policy Advocates", "Health Professionals", "Researchers"],
      readTime: "60 min (full report)",
      source: "World Health Organization",
      year: 2023,
      tags: ["WHO", "prevalence", "intervention", "policy", "clinical"],
      whatsappEnabled: true,
      whatsappKeyword: "WHO gaming report",
      difficulty: "Advanced",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 74,
      url: "#",
    },

    // ─────────── RESPONSIBLE GAMING — VIDEOS ───────────
    {
      id: "rg-vid-001",
      focusArea: "Responsible Gaming",
      type: "Video",
      title: "Building Healthy Gaming Habits (For Teens)",
      description:
        "20-minute animated explainer for 13–18 year olds on spotting unhealthy gaming patterns, setting personal limits, and talking to adults about gaming concerns.",
      audience: ["Youth"],
      duration: "20 min",
      source: "HLTYBeings Channel",
      year: 2024,
      tags: ["teens", "animation", "habits", "explainer"],
      whatsappEnabled: true,
      whatsappKeyword: "gaming habits video",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },
    {
      id: "rg-vid-002",
      focusArea: "Responsible Gaming",
      type: "Video",
      title: "What Parents Need to Know About Online Games",
      description:
        "35-minute documentary-style video featuring child psychologists and parents discussing age ratings, in-game purchases, online strangers, and warning signs to watch for.",
      audience: ["Parents"],
      duration: "35 min",
      source: "HLTYBeings Channel",
      year: 2025,
      tags: ["parents", "documentary", "online safety", "in-app purchases"],
      whatsappEnabled: true,
      whatsappKeyword: "parents gaming video",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },

    // ─────────── RESPONSIBLE GAMING — WORKSHOPS ───────────
    {
      id: "rg-wsh-001",
      focusArea: "Responsible Gaming",
      type: "Workshop",
      title: "Responsible Gaming Community Workshop",
      description:
        "Full facilitator pack for a 3-hour community session. Includes slide deck (40 slides), icebreaker activities, group discussion guides, handouts, and a post-session survey.",
      audience: ["Community Leaders", "NGOs", "School Counsellors"],
      duration: "3 hours",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["facilitator", "community", "workshop", "slides"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Intermediate",
      language: "English",
      downloadable: true,
      fileFormat: "ZIP (PPTX + PDF + DOCX)",
      url: "#",
    },

    // ─────────── TECH MISUSE — ARTICLES ───────────
    {
      id: "tm-art-001",
      focusArea: "Tech Misuse",
      type: "Article",
      title: "12 Dark Patterns in Social Media You Should Know",
      description:
        "Illustrated breakdown of manipulative design tactics — infinite scroll, fake social proof, notification flooding, artificial urgency — and the psychology behind why they work.",
      audience: ["General Public", "Youth", "Educators"],
      readTime: "9 min",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["dark patterns", "social media", "manipulation", "design"],
      whatsappEnabled: true,
      whatsappKeyword: "dark patterns",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },
    {
      id: "tm-art-002",
      focusArea: "Tech Misuse",
      type: "Article",
      title: "AI-Generated Misinformation: What It Is & How to Spot It",
      description:
        "How generative AI is being used to create deepfakes, synthetic text, and fake imagery — with practical detection tips and tools for everyday users.",
      audience: ["General Public", "Educators", "Youth"],
      readTime: "11 min",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["AI", "deepfakes", "misinformation", "media literacy"],
      whatsappEnabled: true,
      whatsappKeyword: "AI misinformation",
      difficulty: "Intermediate",
      language: "English",
      downloadable: false,
      url: "#",
    },
    {
      id: "tm-art-003",
      focusArea: "Tech Misuse",
      type: "Article",
      title: "Cyberbullying: How It Happens and What to Do",
      description:
        "Types of cyberbullying (harassment, doxxing, exclusion, impersonation), their psychological impact on victims, and clear action steps for teens, parents, and schools.",
      audience: ["Youth", "Parents", "Educators"],
      readTime: "8 min",
      source: "TechSafe × Childnet",
      year: 2024,
      tags: ["cyberbullying", "online harassment", "youth safety"],
      whatsappEnabled: true,
      whatsappKeyword: "cyberbullying",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },

    // ─────────── TECH MISUSE — GUIDES ───────────
    {
      id: "tm-gui-001",
      focusArea: "Tech Misuse",
      type: "Guide",
      title: "Online Safety Act — Plain Language Summary",
      description:
        "A jargon-free breakdown of what the UK Online Safety Act requires from platforms, what rights users have to report harmful content, and how it applies to Indian users accessing UK platforms.",
      audience: ["General Public", "Policy Advocates"],
      readTime: "14 min",
      source: "TechSafe Coalition",
      year: 2024,
      tags: ["regulation", "online safety", "policy", "rights"],
      whatsappEnabled: true,
      whatsappKeyword: "online safety law",
      difficulty: "Intermediate",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 12,
      url: "#",
    },
    {
      id: "tm-gui-002",
      focusArea: "Tech Misuse",
      type: "Guide",
      title: "Privacy Audit Guide: Lock Down Your Digital Life",
      description:
        "Step-by-step walkthrough for auditing app permissions, location tracking, data sharing settings, and social media privacy controls across Android, iOS, and major platforms.",
      audience: ["General Public", "Youth", "Young Adults"],
      readTime: "20 min",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["privacy", "data", "security", "settings audit"],
      whatsappEnabled: true,
      whatsappKeyword: "privacy guide",
      difficulty: "Beginner",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 16,
      url: "#",
    },
    {
      id: "tm-gui-003",
      focusArea: "Tech Misuse",
      type: "Guide",
      title: "Early Warning Signs of Tech Addiction — For Clinicians",
      description:
        "Clinical indicators checklist for GPs, counsellors, and school psychologists to identify early-stage technology dependency. Includes DSM-5 adjacent screening criteria and referral pathway.",
      audience: ["Health Professionals", "School Counsellors"],
      readTime: "18 min",
      source: "TechSafe × NHS Digital",
      year: 2024,
      tags: ["clinical", "addiction", "screening", "mental health", "referral"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Advanced",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 20,
      url: "#",
    },

    // ─────────── TECH MISUSE — TOOLKITS ───────────
    {
      id: "tm-kit-001",
      focusArea: "Tech Misuse",
      type: "Toolkit",
      title: "Disinformation Literacy Curriculum (6-Session)",
      description:
        "Complete school curriculum for teaching students to evaluate sources, reverse image search, fact-check claims, and recognise AI-generated content. Grades 7–12. Aligned to NEP 2020.",
      audience: ["Educators"],
      readTime: "6 sessions × 50 min",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["media literacy", "curriculum", "fact-checking", "NEP 2020"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Intermediate",
      language: "English",
      downloadable: true,
      fileFormat: "ZIP (PDF + PPTX + DOCX)",
      pages: 68,
      url: "#",
    },
    {
      id: "tm-kit-002",
      focusArea: "Tech Misuse",
      type: "Toolkit",
      title: "Digital Detox Workshop Kit",
      description:
        "Facilitator pack for a 2-hour community digital detox session. Includes slide deck, group reflection exercises, a personal 7-day detox challenge card, and journaling prompts.",
      audience: ["Community Leaders", "NGOs", "HR Teams"],
      duration: "2 hours",
      source: "TechSafe Coalition",
      year: 2025,
      tags: ["digital detox", "workshop", "wellbeing", "community"],
      whatsappEnabled: true,
      whatsappKeyword: "digital detox kit",
      difficulty: "Beginner",
      language: "English",
      downloadable: true,
      fileFormat: "ZIP (PPTX + PDF)",
      url: "#",
    },
    {
      id: "tm-kit-003",
      focusArea: "Tech Misuse",
      type: "Toolkit",
      title: "Cyberbullying Response Protocol for Schools",
      description:
        "Step-by-step institutional protocol for school administrators: how to receive a report, document incidents, support the victim, address the perpetrator, and communicate with parents.",
      audience: ["School Administrators", "Educators"],
      readTime: "Reference document",
      source: "TechSafe × Childnet",
      year: 2024,
      tags: ["cyberbullying", "protocol", "schools", "administration"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Intermediate",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 14,
      url: "#",
    },

    // ─────────── TECH MISUSE — RESEARCH ───────────
    {
      id: "tm-res-001",
      focusArea: "Tech Misuse",
      type: "Research",
      title: "Social Media & Teen Mental Health — Meta-Analysis of 47 Studies",
      description:
        "The Lancet's review of 47 studies on social media use and adolescent mental health. Key finding: passive consumption (scrolling) correlated with anxiety; active use (creating, messaging) showed neutral or positive outcomes.",
      audience: ["Researchers", "Health Professionals", "Policy Advocates"],
      readTime: "50 min (full paper)",
      source: "The Lancet",
      year: 2024,
      tags: ["social media", "teens", "mental health", "meta-analysis", "anxiety"],
      whatsappEnabled: true,
      whatsappKeyword: "social media research",
      difficulty: "Advanced",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 44,
      url: "#",
    },
    {
      id: "tm-res-002",
      focusArea: "Tech Misuse",
      type: "Research",
      title: "Screen Time & Sleep: Evidence Review (28 Studies)",
      description:
        "Systematic review on blue light exposure, pre-sleep device use, and notification-driven sleep disruption. Covers adolescents and adults with recommendations for device curfews.",
      audience: ["Researchers", "Health Professionals", "Parents"],
      readTime: "45 min (full paper)",
      source: "Sleep Foundation Research Division",
      year: 2024,
      tags: ["sleep", "blue light", "screen time", "systematic review"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Advanced",
      language: "English",
      downloadable: true,
      fileFormat: "PDF",
      pages: 36,
      url: "#",
    },

    // ─────────── TECH MISUSE — VIDEOS ───────────
    {
      id: "tm-vid-001",
      focusArea: "Tech Misuse",
      type: "Video",
      title: "Dark Patterns in Tech: A Visual Guide",
      description:
        "15-minute animated breakdown of the 12 most common manipulative design patterns used by apps and platforms — with real screenshots and practical counter-tactics.",
      audience: ["General Public", "Youth", "Educators"],
      duration: "15 min",
      source: "HLTYBeings Channel",
      year: 2025,
      tags: ["dark patterns", "animation", "awareness", "apps"],
      whatsappEnabled: true,
      whatsappKeyword: "dark patterns video",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },
    {
      id: "tm-vid-002",
      focusArea: "Tech Misuse",
      type: "Video",
      title: "Privacy Audit Walkthrough (Step-by-Step)",
      description:
        "15-minute screen-recorded tutorial walking users through auditing their phone settings on Android and iOS — app permissions, location data, ad tracking, and social privacy.",
      audience: ["General Public", "Youth"],
      duration: "15 min",
      source: "HLTYBeings Channel",
      year: 2024,
      tags: ["privacy", "tutorial", "screencast", "settings"],
      whatsappEnabled: true,
      whatsappKeyword: "privacy video",
      difficulty: "Beginner",
      language: "English",
      downloadable: false,
      url: "#",
    },

    // ─────────── TECH MISUSE — WORKSHOPS ───────────
    {
      id: "tm-wsh-001",
      focusArea: "Tech Misuse",
      type: "Workshop",
      title: "Digital Citizenship Workshop for Corporates",
      description:
        "2-hour facilitated workshop for workplace teams on responsible tech use, managing digital wellbeing at work, and building healthy boundaries with devices. Includes HR policy template.",
      audience: ["HR Teams", "Corporate"],
      duration: "2 hours",
      source: "TechSafe × HLTYBeings",
      year: 2025,
      tags: ["corporate", "HR", "digital wellbeing", "workplace"],
      whatsappEnabled: false,
      whatsappKeyword: null,
      difficulty: "Beginner",
      language: "English",
      downloadable: true,
      fileFormat: "ZIP (PPTX + PDF + DOCX)",
      url: "#",
    },
  ] as Resource[],

  whatsappBot: {
    botName: "TechSafe Bot",
    number: "+91-XXXXXXXXXX",
    platform: "WhatsApp Business API",
    provider: "Twilio / WATI / GupShup",

    keywordFlows: [
      { keyword: "gaming disorder", response: "Here's TechSafe's evidence-based overview of gaming disorder — what it is, how to spot it, and what to do.", resourceId: "rg-art-001", nudge: "Did you know? WHO estimates 3–4% of gamers may have gaming disorder. Early awareness is key. 🎮" },
      { keyword: "screen time guide", response: "Sending you our complete Parent's Guide to Screen Time — age-by-age recommendations and daily templates.", resourceId: "rg-gui-001", nudge: "Tip: The WHO recommends no screen time for under 2s, and max 1 hr/day for ages 2–4. 📱" },
      { keyword: "teen gaming talk", response: "Here's our guide with real conversation scripts to talk to your teen about gaming — no conflict, just clarity.", resourceId: "rg-gui-002", nudge: "Reminder: Teens are more receptive when conversations happen during calm moments, not after a gaming session. 💬" },
      { keyword: "gaming check", response: "Take our 10-min self-assessment to understand your gaming patterns. Completely private, personalised results.", resourceId: "rg-kit-003", nudge: "Weekly check-in: How many hours did you game this week? ✅" },
      { keyword: "family agreement", response: "Download our printable Family Tech Agreement — fill it out together to set rules everyone agrees on.", resourceId: "rg-kit-002", nudge: "Families who agree on rules together stick to them longer. 📋" },
      { keyword: "gaming habits video", response: "Watch our 20-min explainer for teens on building healthier gaming habits.", resourceId: "rg-vid-001", nudge: "Short watch, big impact — forward this video to a young gamer you care about. 🎥" },
      { keyword: "parents gaming video", response: "Here's our 35-min documentary for parents on everything you need to know about online games.", resourceId: "rg-vid-002", nudge: "Knowing what your child is playing is step 1. 👀" },
      { keyword: "WHO gaming report", response: "Sending you the WHO's full report on gaming disorder — prevalence, interventions, and policy guidance.", resourceId: "rg-res-002", nudge: "Policy fact: WHO added gaming disorder to ICD-11 in 2019. 🌍" },
      { keyword: "dark patterns", response: "Read our illustrated guide to 12 dark patterns in social media — and how to protect yourself.", resourceId: "tm-art-001", nudge: "Awareness nudge: Every time you feel compelled to keep scrolling, a dark pattern might be at work. 🔁" },
      { keyword: "dark patterns video", response: "Watch our 15-min animated breakdown of dark patterns used by apps — with real examples.", resourceId: "tm-vid-001", nudge: "Once you see dark patterns, you can't unsee them. 🎬" },
      { keyword: "AI misinformation", response: "Here's our guide on AI-generated misinformation — what deepfakes are, how to spot them, and what tools help.", resourceId: "tm-art-002", nudge: "Before you share that viral video — pause. Could this be AI-generated? 🤖" },
      { keyword: "cyberbullying", response: "Read our guide on cyberbullying — types, impacts, and exactly what to do if you or someone you know is affected.", resourceId: "tm-art-003", nudge: "Cyberbullying affects 1 in 3 young people online. 🛡" },
      { keyword: "online safety law", response: "Here's our plain-language summary of the Online Safety Act — your rights and what platforms must do.", resourceId: "tm-gui-001", nudge: "Did you know you can report harmful content and platforms are legally required to act? ⚖" },
      { keyword: "privacy guide", response: "Download our Privacy Audit Guide — step-by-step to lock down your phone and social accounts.", resourceId: "tm-gui-002", nudge: "Quick challenge: Check how many apps have access to your location right now. 🔒" },
      { keyword: "privacy video", response: "Watch our 15-min screen-recorded walkthrough to audit your phone privacy settings — Android and iOS.", resourceId: "tm-vid-002", nudge: "Most people have never checked their app permissions. 📲" },
      { keyword: "social media research", response: "Sending you The Lancet's meta-analysis of 47 studies on social media and teen mental health.", resourceId: "tm-res-001", nudge: "Research reminder: Scrolling passively is linked to anxiety. Creating and connecting is not. ❤" },
      { keyword: "digital detox kit", response: "Here's our Digital Detox Workshop Kit — run a 2-hour session for your community or team.", resourceId: "tm-kit-002", nudge: "Weekend nudge: Try a 2-hour phone-free window this Sunday. 🌿" },
    ] as KeywordFlow[],

    nudgeSchedule: {
      frequency: "3x per week",
      days: ["Monday", "Wednesday", "Friday"],
      time: "09:00 AM IST",
      optIn: true,
      optInKeyword: "JOIN TECHSAFE",
      optOutKeyword: "STOP",
      categories: [
        { name: "Monday Mindset", theme: "Responsible Gaming", example: "This week's gaming goal: try one screen-free hour each evening. 🎮" },
        { name: "Wednesday Wisdom", theme: "Tech Misuse Awareness", example: "Before you share something online today — pause for 3 seconds. 💡" },
        { name: "Friday Resource Drop", theme: "New Resource Highlight", example: "New this week: our Family Tech Agreement template. 📥" },
      ] as NudgeCategory[],
    },

    commands: [
      { trigger: "MENU", response: "Welcome to TechSafe Bot! Reply with a keyword to get resources." },
      { trigger: "HELP", response: "Need help? Visit hlty.in/techsafe or email techsafe@hlty.in" },
      { trigger: "JOIN TECHSAFE", response: "You're in! 🎉 You'll receive 3 awareness nudges per week." },
      { trigger: "STOP", response: "You've been unsubscribed from TechSafe nudges." },
    ] as BotCommand[],
  },

  filterConfig: {
    focusAreas: ["Responsible Gaming", "Tech Misuse"] as FocusArea[],
    types: ["Article", "Guide", "Toolkit", "Research", "Video", "Workshop"] as ResourceType[],
    audiences: [
      "Youth", "Parents", "Educators", "Health Professionals",
      "Policy Advocates", "General Public", "Researchers", "Community Leaders",
      "School Counsellors", "School Administrators", "Corporate", "NGOs",
    ],
    difficulty: ["Beginner", "Intermediate", "Advanced"] as Difficulty[],
  },
} as const;

// ── Utility functions ──

export function getByFocusArea(area: FocusArea): Resource[] {
  return TECHSAFE_DATABASE.resources.filter((r) => r.focusArea === area);
}

export function getByType(type: ResourceType): Resource[] {
  return TECHSAFE_DATABASE.resources.filter((r) => r.type === type);
}

export function getByAudience(audience: string): Resource[] {
  return TECHSAFE_DATABASE.resources.filter((r) => r.audience.includes(audience));
}

export function getWhatsappResources(): Resource[] {
  return TECHSAFE_DATABASE.resources.filter((r) => r.whatsappEnabled);
}

export function getDownloadable(): Resource[] {
  return TECHSAFE_DATABASE.resources.filter((r) => r.downloadable);
}

export function searchResources(query: string): Resource[] {
  const q = query.toLowerCase();
  return TECHSAFE_DATABASE.resources.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.tags.some((t) => t.includes(q)) ||
      r.focusArea.toLowerCase().includes(q) ||
      r.type.toLowerCase().includes(q),
  );
}

export function getWhatsappFlow(keyword: string): KeywordFlow | undefined {
  return TECHSAFE_DATABASE.whatsappBot.keywordFlows.find(
    (f) => f.keyword.toLowerCase() === keyword.toLowerCase(),
  );
}
