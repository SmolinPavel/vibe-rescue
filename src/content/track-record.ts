type Rejection = {
  store: string;
  /** What was being reviewed, and the policy the store named. */
  submission: string;
  reason: string;
  response: string;
  result: string;
};

/** Real rejections of Council. The full account is in the `app-store-rejection` guide. */
export const rejections: Rejection[] = [
  {
    store: "Google Play",
    submission: "First public release, September 2026. Misleading Claims policy.",
    reason:
      "The icon on the phone didn’t match the one in the store.",
    response:
      "Part of the Android icon was still the template’s. I replaced it and resubmitted the same day.",
    result: "Live the next day",
  },
  {
    store: "App Store",
    submission: "An update, September 2026. Guideline 2.1(b).",
    reason: "A purchase failed on the reviewer’s iPad.",
    response:
      "I traced that purchase in my logs and found nothing wrong on my side. I replied with the evidence and resubmitted the same build.",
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
      "Apps from Cursor, Lovable, Replit, Claude Code, and Codex. My own tools include TypeScript, React, Next.js, Node.js, Supabase, and React Native.",
  },
] as const;
