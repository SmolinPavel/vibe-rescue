type Rejection = {
  store: string;
  /** What was being reviewed when the store said no. */
  submission: string;
  reason: string;
  cause: string;
  response: string;
  result: string;
};

/** Real rejections of Council. The full account is in the `app-store-rejection` guide. */
export const rejections: Rejection[] = [
  {
    store: "Google Play",
    submission: "First public release, September 2026",
    reason:
      "Misleading Claims policy. The icon on the phone didn’t match the one in the store.",
    cause:
      "Android builds its icon from separate layers. I had replaced the main icon, but the layers were still the template’s.",
    response: "Replaced the layers and resubmitted the same day.",
    result: "Live the next day",
  },
  {
    store: "App Store",
    submission: "An update, September 2026",
    reason: "Guideline 2.1(b). A purchase failed on the reviewer’s iPad.",
    cause:
      "I traced that exact attempt in my logs. Everything on my side was in order, so I concluded the store’s test purchase system had failed.",
    response: "Replied with the evidence and resubmitted the same build.",
    result: "Live, with no code changed",
  },
];

/** Checkable facts about Pavel. Past employers are not clients. */
export const background = [
  {
    title: "10+ years in software",
    detail:
      "I build web and mobile apps, and I’ve led engineering teams as well as working hands-on.",
  },
  {
    title: "Formerly at Pagoda",
    detail:
      "I was an engineer in the ecosystem of NEAR Protocol, a blockchain platform.",
  },
  {
    title: "What I work with",
    detail:
      "TypeScript, React, Next.js, Node.js, PostgreSQL, Supabase, React Native, Expo, AI agents, and Web3.",
  },
] as const;
