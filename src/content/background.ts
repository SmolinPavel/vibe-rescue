import { site } from "./site";

type ProofPoint = { title: string; detail: string; href?: string };

/** Checkable facts shown under the hero. Past employers are not clients. */
export const proofPoints: ProofPoint[] = [
  {
    title: "10+ years",
    detail: "Building web and mobile products professionally",
  },
  {
    title: site.product.name,
    detail: "My own product, live on iOS, Android, and the web",
    href: site.product.website,
  },
  {
    title: "Formerly at Pagoda",
    detail: "Engineer working in the NEAR Protocol ecosystem",
  },
  {
    title: "Team leadership",
    detail: "I’ve led engineering teams as well as building hands-on",
  },
];

export const capabilities = [
  { area: "Web apps", detail: "TypeScript, JavaScript, React, Next.js" },
  {
    area: "Logins, data, and servers",
    detail: "Node.js, PostgreSQL, Supabase",
  },
  { area: "iPhone and Android apps", detail: "React Native, Expo" },
  { area: "AI features", detail: "AI agents, LLM-powered applications" },
  { area: "Web3", detail: "Blockchain and wallet integrations" },
] as const;
