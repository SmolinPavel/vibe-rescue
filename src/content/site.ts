/** Brand, owner and link details used across the whole site. */
export const site = {
  name: "Vibe Rescue",
  tagline: ["You vibe-coded it.", "I'll help you ship it."],
  description:
    "Pavel Smolin, a software engineer with 10+ years of experience, helps founders finish, fix, and launch apps built with AI coding tools.",
  /** Set NEXT_PUBLIC_SITE_URL once the domain is decided. */
  url: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  email: "hello@pavelsmolin.com",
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

export const navigation = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
] as const;
