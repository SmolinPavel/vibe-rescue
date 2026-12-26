export type Service = {
  name: string;
  /** Price in whole US dollars. */
  price: number;
  /** True when the price is a starting point rather than a fixed fee. */
  startingAt: boolean;
  summary: string;
  goodFor: string;
};

export type ServiceGroup = {
  title: string;
  description: string;
  tone: "light" | "dark";
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "I look, you decide",
    description: "Fixed price. You leave knowing what to do next.",
    tone: "light",
    services: [
      {
        name: "Engineering Consultation",
        price: 149,
        startingAt: false,
        summary:
          "A 60-minute session on one specific problem. We look at the relevant code together, and you get clear next steps.",
        goodFor: "You're stuck on one thing and need a straight answer.",
      },
      {
        name: "Code Review",
        price: 399,
        startingAt: false,
        summary:
          "A professional review of a scope we agree on: architecture, code quality, performance, and production readiness.",
        goodFor: "It seems to work, and you want to know if it's safe to launch.",
      },
    ],
  },
  {
    title: "I get in and do the work",
    description: "Priced by scope. We agree on it before I start.",
    tone: "dark",
    services: [
      {
        name: "Fix My App",
        price: 699,
        startingAt: true,
        summary:
          "Hands-on engineering to resolve bugs, broken integrations, and the technical issues your AI tool keeps circling.",
        goodFor: "Something is broken and prompting isn't fixing it.",
      },
      {
        name: "Ship My App",
        price: 1999,
        startingAt: true,
        summary:
          "I help get your existing app ready for production and launch it on the web or the mobile app stores.",
        goodFor: "The prototype works. Now it has to be a real product.",
      },
    ],
  },
];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatPrice = (price: number) => usd.format(price);

export const lowestPrice = Math.min(
  ...serviceGroups.flatMap((group) => group.services.map((s) => s.price)),
);
