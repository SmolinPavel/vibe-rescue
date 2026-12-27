/** Brand, owner and link details used across the whole site. */
export const site = {
  name: "Vibe Rescue",
  tagline: "You vibe-coded it. I’ll help you ship it.",
  /** The tagline as set in the hero, with the words that get the butter underline. */
  taglineLines: [
    { text: "You vibe-coded it.", highlight: "" },
    { text: "I’ll help you", highlight: "ship it." },
  ],
  description:
    "Pavel Smolin, a software engineer with 10+ years of experience, helps founders turn AI-built prototypes into reliable, production-ready apps.",
  /** Page title in search results: says what the service does, unlike the tagline. */
  searchTitle: "Fix and launch your vibe-coded app",
  /** Search result snippet. The lowest price is added after it. */
  searchDescription:
    "Stuck with an app built in Lovable, Cursor, or Replit? Software engineer Pavel Smolin fixes bugs, reviews code, and helps you launch.",
  /** Canonical production URL. Preview deployments point here too, on purpose. */
  url: "https://vibe-rescue.com",
  email: "hello@pavelsmolin.com",
  /** Google Analytics measurement ID. Public by design: every visitor's browser sees it. */
  analyticsId: "G-SSNJ8G0CJ9",
  /** The one label used for every button that leads to the contact form. */
  callToAction: "Get help with my app",
  owner: {
    name: "Pavel Smolin",
    website: "https://pavelsmolin.com",
    github: "https://github.com/SmolinPavel",
    linkedin: "https://www.linkedin.com/in/p-smolin/",
  },
  product: {
    name: "Council AI Advisors",
    website: "https://trycouncil.app",
    appStore: "https://apps.apple.com/app/id6784797158",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.isingwithaz.council",
  },
} as const;

/** Absolute, so the menu also works from the guide pages. */
export const navigation = [
  { label: "Example", href: "/#example" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
] as const;
