// HLTY Resource Bank — funnel content catalog (40 entries)
// Mirrors HLTY_Resource_Bank_1.xlsx (Page 1 of the upload).
// Each resource is a marketing/awareness asset that funnels to an
// existing destination route (and optionally to WhatsApp).

export type ResourceTopic = "Gaming" | "Misuse of Tech";

export type ResourceContentType =
  | "Hook Reel"
  | "Hook"
  | "Quick Fix"
  | "Action Card"
  | "Checklist"
  | "PDF Guide"
  | "Video Course"
  | "Research Article"
  | "Research Video"
  | "Parent Script"
  | "Interactive Tool"
  | "Visual"
  | "Visual / Reel"
  | "Relatable"
  | "Educational"
  | "Podcast";

export type ResourceFormat =
  | "Video"
  | "Downloadable PDF"
  | "Text"
  | "Interactive"
  | "Carousel"
  | "Carousel / Reel"
  | "Audio";

export type ResourceGoal =
  | "Action"
  | "Awareness"
  | "Lead"
  | "Save"
  | "Curiosity"
  | "Engagement"
  | "Education"
  | "Solution";

export type Resource = {
  id: string;
  slug: string;
  topic: ResourceTopic;
  focusArea: string;
  contentType: ResourceContentType;
  format: ResourceFormat;
  hook: string;
  idea: string;
  duration: string;
  linkTarget: string;
  resourceLabel: string;
  ctaText: string;
  goal: ResourceGoal;
  audience: readonly string[];
  status: "Ready" | "Draft";
};

export const resources: readonly Resource[] = [
  // ── GAMING (RG001 – RG015) ───────────────────────────────────────
  { id: "RG001", slug: "gaming-addiction-warning-signs", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Hook Reel", format: "Video", hook: "Gaming 5 hrs = THIS happens", idea: "Brain + sleep impact from gaming", duration: "5–8s", linkTarget: "/guides", resourceLabel: "Gaming control guide", ctaText: "Fix gaming here", goal: "Action", audience: ["Parents", "Teens"], status: "Ready" },
  { id: "RG002", slug: "gaming-control-guide", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Quick Fix", format: "Video", hook: "Fix gaming in 3 steps", idea: "3-step gaming control plan", duration: "10–15s", linkTarget: "/guides", resourceLabel: "Gaming plan", ctaText: "Start plan", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "RG003", slug: "gaming-balance-plan", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Quick Fix", format: "Video", hook: "Allow but control gaming", idea: "Balanced gaming plan for kids", duration: "10–15s", linkTarget: "/guides", resourceLabel: "Gaming system", ctaText: "Balance gaming", goal: "Solution", audience: ["Parents"], status: "Ready" },
  { id: "RG004", slug: "gaming-contract", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Action Card", format: "Downloadable PDF", hook: "Gaming Contract Template for Families", idea: "Fillable family gaming agreement with rules & consequences", duration: "5 min setup", linkTarget: "/playcards", resourceLabel: "Gaming contract card", ctaText: "Download contract", goal: "Save", audience: ["Parents"], status: "Ready" },
  { id: "RG005", slug: "gaming-red-flags", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Interactive Tool", format: "Interactive", hook: "How addicted is your child?", idea: "Quiz to identify healthy vs problematic gaming", duration: "8 min", linkTarget: "/assessments", resourceLabel: "Gaming addiction test", ctaText: "Check your child", goal: "Lead", audience: ["Parents"], status: "Ready" },
  { id: "RG006", slug: "gaming-esports-difference", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Research Article", format: "Text", hook: "Esports vs Harmful Gaming: The Difference", idea: "Evidence-based article differentiating healthy esports from addiction", duration: "15 min read", linkTarget: "/guides", resourceLabel: "Gaming guide", ctaText: "Read the research", goal: "Awareness", audience: ["Parents", "Educators"], status: "Ready" },
  { id: "RG007", slug: "fortnite-roblox-guide", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Parent Script", format: "Text", hook: "Fortnite, Roblox & TikTok: Parent Survival Guide", idea: "Exact scripts for talking to kids about popular gaming apps", duration: "10 min read", linkTarget: "/guides", resourceLabel: "App parent guide", ctaText: "Get the scripts", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "RG008", slug: "screen-addiction-mental-health", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Visual / Reel", format: "Video", hook: "Screens after 9 PM = brain damage", idea: "Sleep disruption and screen link explained", duration: "10–15s", linkTarget: "/awareness/symptoms", resourceLabel: "Sleep mapping", ctaText: "Check impact", goal: "Awareness", audience: ["Parents"], status: "Ready" },
  { id: "RG009", slug: "screen-time-control-card", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Quick Fix", format: "Video", hook: "Reduce screen time fast", idea: "Method to cut screen time step by step", duration: "10–15s", linkTarget: "/playcards", resourceLabel: "Screen control card", ctaText: "Apply today", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "RG010", slug: "30day-screen-habit", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Checklist", format: "Downloadable PDF", hook: "30-Day Screen Habit Builder", idea: "Printable tracker with daily goals & family conversation starters", duration: "20 min setup", linkTarget: "/guides", resourceLabel: "Screen reduction plan", ctaText: "Start the 30-day plan", goal: "Save", audience: ["Parents", "Teens"], status: "Ready" },
  { id: "RG011", slug: "weekend-gaming-plan", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Quick Fix", format: "Video", hook: "Fix weekend gaming binge", idea: "Replace screen time with activities on weekends", duration: "10–15s", linkTarget: "/guides", resourceLabel: "Weekend routine", ctaText: "Plan weekend", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "RG012", slug: "dopamine-gaming-science", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Educational", format: "Carousel / Reel", hook: "Your child is not lazy — it's dopamine", idea: "How gaming algorithms exploit dopamine loops", duration: "10–15s", linkTarget: "/awareness/dangers", resourceLabel: "Dopamine explanation", ctaText: "Understand this", goal: "Curiosity", audience: ["Parents", "Educators"], status: "Ready" },
  { id: "RG013", slug: "anxious-generation-video", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Research Video", format: "Video", hook: "How smartphones drive anxiety in teens", idea: "15-min explainer by Jonathan Haidt on gaming + mental health", duration: "15 min", linkTarget: "/awareness/dangers", resourceLabel: "Anxious Generation explainer", ctaText: "Watch the research", goal: "Education", audience: ["Parents", "Educators"], status: "Ready" },
  { id: "RG014", slug: "kid-after-gaming-skit", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Relatable", format: "Video", hook: "Kid after 5 hours of gaming", idea: "Relatable skit showing behavioral change post gaming", duration: "10–20s", linkTarget: "/awareness/symptoms", resourceLabel: "Behavior mapping", ctaText: "See why", goal: "Engagement", audience: ["Parents"], status: "Ready" },
  { id: "RG015", slug: "parent-vs-kid-gaming", topic: "Gaming", focusArea: "Responsible Gaming", contentType: "Relatable", format: "Video", hook: "When mom says stop gaming", idea: "Parent-child gaming conflict skit with solution", duration: "10–20s", linkTarget: "/guides", resourceLabel: "Gaming plan", ctaText: "Handle better", goal: "Engagement", audience: ["Parents"], status: "Ready" },

  // ── MISUSE OF TECH (MT001 – MT025) ───────────────────────────────
  { id: "MT001", slug: "screen-dependency-check", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook Reel", format: "Video", hook: "Your child is not lazy", idea: "Dopamine addiction from screen dependency", duration: "5–8s", linkTarget: "/assessments", resourceLabel: "Screen addiction test", ctaText: "Check your child", goal: "Lead", audience: ["Parents"], status: "Ready" },
  { id: "MT002", slug: "school-device-guide", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "PDF Guide", format: "Text", hook: "Tech Misuse in Schools: Survival Guide", idea: "How school devices expose kids to harmful content & parent rights", duration: "18 min read", linkTarget: "/guides", resourceLabel: "School device parent guide", ctaText: "Read the guide", goal: "Awareness", audience: ["Parents", "Educators"], status: "Ready" },
  { id: "MT003", slug: "social-media-detection", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Checklist", format: "Downloadable PDF", hook: "Social Media Misuse Detection Checklist", idea: "Warning signs of grooming, sextortion, predatory behavior", duration: "10 min setup", linkTarget: "/guides", resourceLabel: "Detection checklist", ctaText: "Download checklist", goal: "Save", audience: ["Parents"], status: "Ready" },
  { id: "MT004", slug: "parental-controls-setup", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Video Course", format: "Video", hook: "Set up parental controls in 6 steps", idea: "Step-by-step controls on iOS, Android, Windows, Mac", duration: "35 min total", linkTarget: "/guides", resourceLabel: "Parental control guide", ctaText: "Set controls now", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT005", slug: "data-privacy-action-card", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Action Card", format: "Downloadable PDF", hook: "What does TikTok know about your kid?", idea: "Quick-reference card: data TikTok, Instagram, YouTube collect from kids", duration: "3 min read", linkTarget: "/playcards", resourceLabel: "Data privacy card", ctaText: "Get the card", goal: "Awareness", audience: ["Parents"], status: "Ready" },
  { id: "MT006", slug: "cyberbullying-apps", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Visual / Reel", format: "Video", hook: "Cyberbullying via Snapchat & Discord", idea: "How cyberbullying happens on apps + parent response strategies", duration: "8 min", linkTarget: "/awareness/symptoms", resourceLabel: "Behavior lookup", ctaText: "Find cause", goal: "Awareness", audience: ["Parents", "Teens"], status: "Ready" },
  { id: "MT007", slug: "tech-misuse-policy-builder", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Interactive Tool", format: "Interactive", hook: "Build your family tech policy", idea: "Answer questions → auto-generates custom family tech agreement", duration: "15 min", linkTarget: "/system", resourceLabel: "Family policy builder", ctaText: "Build your policy", goal: "Engagement", audience: ["Parents"], status: "Ready" },
  { id: "MT008", slug: "kids-bored-fast-hook", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook Reel", format: "Video", hook: "Why kids get bored in 10 seconds", idea: "Dopamine and short attention spans from screen misuse", duration: "5–8s", linkTarget: "/awareness/dangers", resourceLabel: "Dopamine explanation", ctaText: "Understand why", goal: "Curiosity", audience: ["Parents"], status: "Ready" },
  { id: "MT009", slug: "phone-rules-card", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Action Card", format: "Downloadable PDF", hook: "3 phone rules every family needs", idea: "Practical boundary-setting card for home tech use", duration: "3 min read", linkTarget: "/playcards", resourceLabel: "Phone rules card", ctaText: "Apply rules", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT010", slug: "focus-test", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook Reel", format: "Video", hook: "Child can't focus — check this", idea: "Short attention span linked to screen misuse", duration: "5–8s", linkTarget: "/assessments", resourceLabel: "Focus test", ctaText: "Check now", goal: "Lead", audience: ["Parents"], status: "Ready" },
  { id: "MT011", slug: "morning-phone-habit", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook", format: "Video", hook: "First mistake every morning", idea: "Phone use right after waking up and its impact", duration: "5–8s", linkTarget: "/playcards", resourceLabel: "Morning rule card", ctaText: "Fix morning", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT012", slug: "no-phone-study-setup", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Quick Fix", format: "Video", hook: "No phone study setup in 3 steps", idea: "Create a phone-free study environment for kids", duration: "10–15s", linkTarget: "/playcards", resourceLabel: "Study setup card", ctaText: "Fix today", goal: "Action", audience: ["Parents", "Teens"], status: "Ready" },
  { id: "MT013", slug: "homework-phone-hook", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook", format: "Video", hook: "Homework + phone = zero focus", idea: "How phone during study time tanks grades", duration: "5–8s", linkTarget: "/playcards", resourceLabel: "Study setup card", ctaText: "Fix study", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT014", slug: "tech-misuse-school-performance", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Podcast", format: "Audio", hook: "How tech misuse drops grades", idea: "Educators on how excessive tech drops learning outcomes & solutions", duration: "38 min", linkTarget: "/awareness/symptoms", resourceLabel: "Academic impact mapping", ctaText: "Check impact", goal: "Awareness", audience: ["Parents", "Educators"], status: "Ready" },
  { id: "MT015", slug: "kids-dont-listen-hook", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook", format: "Video", hook: "Kids don't listen anymore", idea: "Link between screen misuse and discipline breakdown", duration: "5–8s", linkTarget: "/system", resourceLabel: "Parenting system", ctaText: "Fix discipline", goal: "Engagement", audience: ["Parents"], status: "Ready" },
  { id: "MT016", slug: "no-rules-more-screen", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook", format: "Video", hook: "No rules = more screen time", idea: "Structure problem in homes without tech rules", duration: "5–8s", linkTarget: "/guides", resourceLabel: "Routine plan", ctaText: "Fix structure", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT017", slug: "daily-reset-plan", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Quick Fix", format: "Video", hook: "Reset your child's day in 3 steps", idea: "Daily routine reset to reduce tech dependency", duration: "10–15s", linkTarget: "/guides", resourceLabel: "Reset plan", ctaText: "Start reset", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT018", slug: "evening-routine-fix", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Quick Fix", format: "Video", hook: "Fix evenings: study + play balance", idea: "Evening routine without screen dependency", duration: "10–15s", linkTarget: "/guides", resourceLabel: "Evening plan", ctaText: "Fix today", goal: "Action", audience: ["Parents"], status: "Ready" },
  { id: "MT019", slug: "cant-sit-without-phone", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Hook", format: "Video", hook: "Can't sit without phone — check this", idea: "Dependency signs and intervention starting points", duration: "5–8s", linkTarget: "/assessments", resourceLabel: "Addiction test", ctaText: "Check now", goal: "Lead", audience: ["Parents"], status: "Ready" },
  { id: "MT020", slug: "indian-parents-screen-humor", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Relatable", format: "Video", hook: "Indian parents vs screens — the reality", idea: "Humorous but accurate depiction of family screen battles", duration: "10–20s", linkTarget: "/system", resourceLabel: "Parenting system", ctaText: "Fix this", goal: "Engagement", audience: ["Parents"], status: "Ready" },
  { id: "MT021", slug: "after-school-phone-habit", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Relatable", format: "Video", hook: "After school = straight to phone", idea: "Relatable daily habit loop with replacement solution", duration: "10–20s", linkTarget: "/guides", resourceLabel: "After-school routine", ctaText: "Fix routine", goal: "Engagement", audience: ["Parents", "Teens"], status: "Ready" },
  { id: "MT022", slug: "brain-impact-animation", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Visual", format: "Video", hook: "How screens rewire your child's brain", idea: "Animation explaining dopamine loops and brain changes from screens", duration: "10–15s", linkTarget: "/awareness/dangers", resourceLabel: "Brain explanation", ctaText: "Learn more", goal: "Education", audience: ["Parents"], status: "Ready" },
  { id: "MT023", slug: "before-after-routine", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Visual", format: "Carousel", hook: "With routine vs without routine", idea: "Before/after visual comparison of a structured vs unstructured day", duration: "10–15s", linkTarget: "/designs", resourceLabel: "Routine chart", ctaText: "Download plan", goal: "Save", audience: ["Parents"], status: "Ready" },
  { id: "MT024", slug: "parenting-system-page", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Educational", format: "Carousel", hook: "Parents doing this wrong", idea: "Reveal the most common parenting mistake around tech", duration: "5–8s", linkTarget: "/system", resourceLabel: "Parenting system page", ctaText: "Fix system", goal: "Engagement", audience: ["Parents"], status: "Ready" },
  { id: "MT025", slug: "tech-free-day-guide", topic: "Misuse of Tech", focusArea: "Misuse of Technology", contentType: "Checklist", format: "Downloadable PDF", hook: "Build a tech-free family day", idea: "Step-by-step guide for one screen-free day per week", duration: "15 min planning", linkTarget: "/guides", resourceLabel: "Tech-free day plan", ctaText: "Plan the day", goal: "Save", audience: ["Parents", "Families"], status: "Ready" },
] as const;

// ── Sitemap (Page 2 of the upload) ──────────────────────────────────
export type SitemapEntry = {
  slug: string;
  url: string;
  section: string;
  description: string;
  priority: "High" | "Medium" | "Low";
};

export const SITEMAP: readonly SitemapEntry[] = [
  { slug: "/assessments", url: "hltybeings.com/assessments", section: "Lead Gen", description: "Screen addiction test, focus test, gaming addiction quiz, behavior assessment", priority: "High" },
  { slug: "/guides", url: "hltybeings.com/guides", section: "Resources", description: "Gaming guide, sleep guide, detox plan, after-school routine, morning plan", priority: "High" },
  { slug: "/playcards", url: "hltybeings.com/playcards", section: "Action Cards", description: "No-phone meal card, study setup card, phone rules card, morning card", priority: "High" },
  { slug: "/library", url: "hltybeings.com/library", section: "Resource Bank", description: "Hooks, quick fixes, action cards, checklists, scripts and research", priority: "High" },
  { slug: "/awareness/symptoms", url: "hltybeings.com/awareness/symptoms", section: "Awareness", description: "Sleep mapping, behavior mapping, energy mapping, focus symptoms, gut mapping", priority: "Medium" },
  { slug: "/awareness/dangers", url: "hltybeings.com/awareness/dangers", section: "Awareness", description: "Brain explanation, dopamine page, addiction science, screen rewiring", priority: "Medium" },
  { slug: "/system", url: "hltybeings.com/system", section: "Parenting", description: "Parenting system, discipline system, habit system, parenting scripts", priority: "Medium" },
  { slug: "/designs", url: "hltybeings.com/designs", section: "Downloads", description: "Routine chart, day timeline, plate chart, printable designs", priority: "Low" },
] as const;

// ── Helpers ─────────────────────────────────────────────────────────
export function getResourcesByRoute(route: string): Resource[] {
  return resources.filter((r) => r.linkTarget === route);
}

export function getResourcesByTopic(topic: ResourceTopic): Resource[] {
  return resources.filter((r) => r.topic === topic);
}

export function getResourcesByContentType(t: ResourceContentType): Resource[] {
  return resources.filter((r) => r.contentType === t);
}

export function getResourcesByGoal(g: ResourceGoal): Resource[] {
  return resources.filter((r) => r.goal === g);
}

export function searchResources(query: string): Resource[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...resources];
  return resources.filter((r) =>
    [r.hook, r.idea, r.slug, r.id, r.focusArea, r.resourceLabel, r.contentType]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

export const RESOURCE_COUNTS = {
  total: resources.length,
  gaming: resources.filter((r) => r.topic === "Gaming").length,
  techMisuse: resources.filter((r) => r.topic === "Misuse of Tech").length,
  hookReels: resources.filter((r) => r.contentType === "Hook Reel" || r.contentType === "Hook").length,
  quickFixes: resources.filter((r) => r.contentType === "Quick Fix").length,
  actionCards: resources.filter((r) => r.contentType === "Action Card").length,
  checklists: resources.filter((r) => r.contentType === "Checklist").length,
  pdfGuides: resources.filter((r) => r.contentType === "PDF Guide").length,
  interactive: resources.filter((r) => r.contentType === "Interactive Tool").length,
  videoCourses: resources.filter((r) => r.contentType === "Video Course").length,
  research: resources.filter((r) => r.contentType === "Research Article" || r.contentType === "Research Video").length,
  scripts: resources.filter((r) => r.contentType === "Parent Script").length,
  podcasts: resources.filter((r) => r.contentType === "Podcast").length,
  downloadable: resources.filter((r) => r.format === "Downloadable PDF").length,
} as const;
