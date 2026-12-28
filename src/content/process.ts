import { site } from "./site";

export const steps = [
  "You describe the problem, in plain English.",
  `I reply by email, usually ${site.replyTime}, and we settle on which service fits.`,
  "I estimate the work first. Then I investigate, review, fix, or help you launch.",
] as const;
