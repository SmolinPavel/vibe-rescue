export const steps = [
  {
    title: "You describe it",
    body: "What the app does, what you built it with, and what’s going wrong. Plain English is exactly right.",
  },
  {
    title: "We pick the right service",
    body: "I ask what I need to know, and we settle on what to look at and which service fits.",
  },
  {
    title: "I get to work",
    body: "I investigate, review, fix, or launch, starting from the code you already have.",
  },
] as const;

/** General advice that holds for any engineer, not a promise of specific terms. */
export const accessTips = [
  {
    title: "Invite, don’t share passwords",
    body: "Most services let you add a person to a project. That way you can see who has access.",
  },
  {
    title: "Keep every account in your name",
    body: "Your code, domain, database, payments, and app store listings should belong to you.",
  },
  {
    title: "Take a backup first",
    body: "Have a copy of your code and your data from before anyone changes anything.",
  },
  {
    title: "Remove access when it’s done",
    body: "Take the person off the project, and replace any secret keys you had to share.",
  },
] as const;
