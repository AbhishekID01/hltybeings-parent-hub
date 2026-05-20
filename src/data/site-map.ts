// Single source of truth for site navigation.
// Clean premium structure without emojis.
// Optimized for modern parenting wellness UI.

export type SiteMapItem = {
  to: string;
  label: string;
  desc: string;
  highlight?: boolean;
};

export type SiteMapCategory = {
  id: string;
  label: string;
  tagline: string;
  items: SiteMapItem[];
};

// -----------------------------------------------------------------------------
// START HERE
// -----------------------------------------------------------------------------

export const SITE_NAV_START_HERE: SiteMapItem[] = [
  {
    to: "/kits",
    label: "All Parent Kits",
    desc: "Find the right parenting support system",
    highlight: true,
  },
  {
    to: "/kits/screen-reset",
    label: "Screen Addiction Reset",
    desc: "A calmer 7-day digital reset plan",
  },
  {
    to: "/kits/sleep-fix",
    label: "Sleep Fix Kit",
    desc: "Healthier bedtime routines and calmer mornings",
  },
  {
    to: "/kits/anger-behaviour",
    label: "Anger & Behaviour",
    desc: "Better emotional regulation strategies",
  },
  {
    to: "/kits/online-safety",
    label: "Online Safety",
    desc: "Digital awareness and protection tools",
  },
  {
    to: "/kits/beginner",
    label: "Beginner Parent Kit",
    desc: "Start understanding the platform quickly",
  },
  {
    to: "/risk-scan",
    label: "AI Risk Scan",
    desc: "Personalized child risk analysis",
  },
];

// -----------------------------------------------------------------------------
// WHAT KIDS FACE
// -----------------------------------------------------------------------------

export const SITE_NAV_RISKS: SiteMapItem[] = [
  {
    to: "/awareness/symptoms",
    label: "Symptom Lookup",
    desc: "Recognize concerning behavioral patterns",
    highlight: true,
  },
  {
    to: "/trends/radar",
    label: "Trend Radar",
    desc: "Weekly alerts about risky online trends",
  },
  {
    to: "/awareness/challenges",
    label: "Viral Challenges",
    desc: "Understand harmful challenge culture",
  },
  {
    to: "/awareness/dangers",
    label: "Digital Dangers",
    desc: "Scams, predators and manipulation",
  },
  {
    to: "/awareness/age-map",
    label: "Risk by Age",
    desc: "Understand risks from ages 3 to 20",
  },
  {
    to: "/awareness/platforms",
    label: "Apps & Platforms",
    desc: "Understand the apps kids use daily",
  },
  {
    to: "/trends",
    label: "Trends to Watch",
    desc: "Track emerging online behaviors",
  },
  {
    to: "/awareness",
    label: "Awareness Overview",
    desc: "Complete digital safety overview",
  },
];

// -----------------------------------------------------------------------------
// TOOLKIT
// -----------------------------------------------------------------------------

export const SITE_NAV_TOOLKIT: SiteMapItem[] = [
  {
    to: "/playcards",
    label: "Playcards",
    desc: "Interactive habit-building learning cards",
  },
  {
    to: "/guides",
    label: "Day-by-Day Guides",
    desc: "Step-by-step parenting frameworks",
  },
  {
    to: "/assessments",
    label: "Assessments",
    desc: "Health and behavior scoring tools",
  },
  {
    to: "/awareness/talks",
    label: "Talk Scripts",
    desc: "Scripts for difficult conversations",
  },
  {
    to: "/parent-tips",
    label: "Parent Tips",
    desc: "Short actionable parenting guidance",
  },
  {
    to: "/tough-topics",
    label: "Tough Topics",
    desc: "Bullying, body image and more",
  },
  {
    to: "/gatekeeper",
    label: "Gatekeeper Ratings",
    desc: "Review games, shows and apps",
    highlight: true,
  },
  {
    to: "/designs",
    label: "Printables & Wallpapers",
    desc: "Family charts and agreements",
  },
  {
    to: "/library",
    label: "Library",
    desc: "Research and long-form resources",
  },
];

// -----------------------------------------------------------------------------
// BODY & MIND
// -----------------------------------------------------------------------------

export const SITE_NAV_BODY_MIND: SiteMapItem[] = [
  {
    to: "/good-news",
    label: "Good News Weekly",
    desc: "Positive stories and parenting insights",
  },
  {
    to: "/stories",
    label: "Stories of Hope",
    desc: "Real transformation stories",
    highlight: true,
  },
  {
    to: "/culture",
    label: "Culture Decoder",
    desc: "Understand slang and youth culture",
  },
  {
    to: "/activities",
    label: "Screen-Free Activities",
    desc: "Healthy offline alternatives",
  },
  {
    to: "/science",
    label: "The Science",
    desc: "Behavior, dopamine and development",
  },
  {
    to: "/life-skills",
    label: "Life Skills Checklist",
    desc: "Track developmental growth",
  },
  {
    to: "/kids",
    label: "Read With Your Child",
    desc: "Kid-friendly educational reading",
  },
  {
    to: "/kids-jokes",
    label: "Kids Joke Jar",
    desc: "Fun family interaction moments",
  },
];

// -----------------------------------------------------------------------------
// PLANS
// -----------------------------------------------------------------------------

export const SITE_NAV_PLANS: SiteMapItem[] = [
  {
    to: "/plans",
    label: "See Plans",
    desc: "Explore family membership options",
  },
  {
    to: "/write-this-for-me",
    label: "Write This For Me",
    desc: "Custom parenting scripts by experts",
    highlight: true,
  },
  {
    to: "/crisis-pack",
    label: "Crisis Pack",
    desc: "Emergency intervention support",
  },
  {
    to: "/invite-partner",
    label: "Invite Your Partner",
    desc: "Parent together with shared access",
  },
  {
    to: "/circle",
    label: "Parent Circle",
    desc: "Connect with similar families",
  },
  {
    to: "/why-upgrade",
    label: "Why Upgrade",
    desc: "Understand premium benefits",
  },
  {
    to: "/urgent",
    label: "Urgent Help",
    desc: "Priority coach assistance",
  },
];

// -----------------------------------------------------------------------------
// FOOTER
// -----------------------------------------------------------------------------

export const SITE_NAV_FOOTER_EXTRA: SiteMapItem[] = [
  {
    to: "/about",
    label: "About",
    desc: "Our mission and team",
  },
  {
    to: "/contact",
    label: "Contact",
    desc: "Reach out to Rooted",
  },
  {
    to: "/explore",
    label: "Explore Map",
    desc: "Browse every section visually",
  },
  {
    to: "/sitemap",
    label: "Sitemap",
    desc: "Complete platform structure",
  },
];

// -----------------------------------------------------------------------------
// FULL SITE MAP
// -----------------------------------------------------------------------------

export const SITE_MAP: SiteMapCategory[] = [
  {
    id: "start",
    label: "Start Here",
    tagline: "Support systems for real parenting challenges.",
    items: SITE_NAV_START_HERE,
  },
  {
    id: "risks",
    label: "What Kids Face",
    tagline: "Understand modern digital and emotional risks.",
    items: SITE_NAV_RISKS,
  },
  {
    id: "toolkit",
    label: "Toolkit",
    tagline: "Resources you can use immediately.",
    items: SITE_NAV_TOOLKIT,
  },
  {
    id: "body-mind",
    label: "Body & Mind",
    tagline: "Healthy routines and family wellness.",
    items: SITE_NAV_BODY_MIND,
  },
  {
    id: "plans",
    label: "Plans & Help",
    tagline: "Get deeper support and expert guidance.",
    items: SITE_NAV_PLANS,
  },
  {
    id: "about",
    label: "About & Contact",
    tagline: "Learn more about Rooted.",
    items: SITE_NAV_FOOTER_EXTRA,
  },
];