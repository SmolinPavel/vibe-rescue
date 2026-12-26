export type Service = {
  /** Used in links and form values. */
  id: string;
  name: string;
  /** Price in whole US dollars. */
  price: number;
  /** True when the price is a starting point rather than a fixed fee. */
  startingAt: boolean;
  /** The question a founder has when this is the right service. */
  question: string;
  summary: string;
  covers: string[];
};

export const services: Service[] = [
  {
    id: "consultation",
    name: "Engineering Consultation",
    price: 149,
    startingAt: false,
    question: "What’s wrong, and what do I do about it?",
    summary:
      "We take 60 minutes to investigate one specific problem. I look at the code behind it, and you leave with next steps you can act on.",
    covers: ["One problem, in depth", "The code behind it", "Clear next steps"],
  },
  {
    id: "code-review",
    name: "Code Review",
    price: 399,
    startingAt: false,
    question: "Is this ready for real customers?",
    summary:
      "I review the part of your app we agree on and tell you what’s solid, what’s risky, and what stands between you and launch.",
    covers: [
      "How it’s put together",
      "Code quality",
      "Speed",
      "Readiness to launch",
    ],
  },
  {
    id: "fix-my-app",
    name: "Fix My App",
    price: 699,
    startingAt: true,
    question: "Can you just make it work?",
    summary:
      "Yes, this is the hands-on one. I get into the code and fix what your AI tool keeps going around in circles on.",
    covers: ["Bugs", "Broken integrations", "Technical issues"],
  },
  {
    id: "ship-my-app",
    name: "Ship My App",
    price: 1999,
    startingAt: true,
    question: "Can you help me get it live?",
    summary:
      "I help prepare the app you already have for production, then launch it on the web or in the mobile app stores.",
    covers: ["Production setup", "Web launch", "App Store and Google Play"],
  },
];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatPrice = (price: number) => usd.format(price);

/** Hash that opens the contact form with a service already chosen. */
export const serviceHash = (id: string) => `ask-${id}`;
