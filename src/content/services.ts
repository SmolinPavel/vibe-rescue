export type Service = {
  /** Used in links and form values. */
  id: string;
  name: string;
  /** Price in whole US dollars. */
  price: number;
  /** The situation a founder is in when this is the right service. */
  bestFor: string;
  includes: string[];
  /** What the customer ends up with. */
  outcome: string;
  /** What makes the final price higher, for services with a starting price. */
  priceNote?: string;
};

export type ServiceGroup = {
  title: string;
  /** Explains what the prices in this group mean. */
  pricing: string;
  /** True when prices are a starting point rather than a fixed fee. */
  startingAt: boolean;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Find out where you stand",
    pricing: "Fixed prices. The amount listed is the fee.",
    startingAt: false,
    services: [
      {
        id: "consultation",
        name: "Engineering Consultation",
        price: 149,
        bestFor: "One thing is wrong, and you need to know why.",
        includes: [
          "60 minutes with me",
          "One specific problem, investigated",
          "A look at the code behind it",
        ],
        outcome: "An explanation of the problem and next steps you can act on.",
      },
      {
        id: "code-review",
        name: "Code Review",
        price: 399,
        bestFor: "It works, and you want to know if it’s ready for customers.",
        includes: [
          "Can customers see each other’s data?",
          "Will it stay fast with more users?",
          "Is it safe to keep building on?",
          "Architecture, code quality, performance, and production readiness",
        ],
        outcome:
          "For the part of the app we agree on: what’s solid, what’s risky, and what stands between you and launch.",
      },
    ],
  },
  {
    title: "Get the work done",
    pricing:
      "Starting prices. The final price depends on the work involved.",
    startingAt: true,
    services: [
      {
        id: "fix-my-app",
        name: "Fix My App",
        price: 699,
        bestFor: "Your AI tool keeps going around in circles.",
        includes: [
          "Bugs that keep coming back",
          "Payments, logins, or other integrations that fail",
          "Errors that only show up on the live site",
        ],
        outcome: "The problems we agree on, fixed hands-on in your app.",
        priceNote: "More integrations and more countries raise the price.",
      },
      {
        id: "ship-my-app",
        name: "Ship My App",
        price: 1999,
        bestFor: "The app is nearly there, and it needs to go live.",
        includes: [
          "Getting your app ready for production",
          "Web launch",
          "App Store and Google Play launch",
        ],
        outcome:
          "Your existing app prepared for real customers, and help getting it live.",
      },
    ],
  },
];

export const services = serviceGroups.flatMap(({ services, startingAt }) =>
  services.map((service) => ({ ...service, startingAt })),
);

export const lowestPrice = Math.min(...services.map(({ price }) => price));

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatPrice = (price: number) => usd.format(price);

export const priceLabel = (startingAt: boolean) =>
  startingAt ? "Starting at" : "Fixed price";

/** Hash that opens the contact form with a service already chosen. */
export const serviceHash = (id: string) => `ask-${id}`;
