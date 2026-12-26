export const steps = [
  {
    title: "You describe it",
    body: "What the app does, what you built it with, and what’s going wrong. Plain English is exactly right.",
  },
  {
    title: "We pick the right service",
    body: "I reply by email with any questions, and we settle on what to look at and which service fits.",
  },
  {
    title: "I get to work",
    body: "I investigate, review, fix, or help you launch, depending on what we agreed.",
  },
] as const;

/** General advice that holds for any engineer, not a promise of specific terms. */
export const accessTips = [
  {
    title: "Invite, don’t share passwords",
    body: "Most services let you add a person to a project, so you can see who has access.",
  },
  {
    title: "Keep every account in your name",
    body: "Code, domain, database, payments, and store listings should belong to you.",
  },
  {
    title: "Take a backup first",
    body: "Have a copy of your code and data from before anyone changes anything.",
  },
  {
    title: "Remove access when it’s done",
    body: "Take the person off the project, and replace any secret keys you shared.",
  },
] as const;
