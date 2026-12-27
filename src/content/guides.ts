import type { Service } from "./services";

type GuideItem = { title: string; body: string };

type GuideSection = {
  title: string;
  paragraphs?: string[];
  items?: GuideItem[];
};

export type Guide = {
  /** The page address: `/${slug}`. Changing it breaks existing links. */
  slug: string;
  /** Short name for menus and lists. */
  label: string;
  /** Title and snippet in search results. */
  searchTitle: string;
  searchDescription: string;
  heading: string;
  /** Answers the page's main question straight away. */
  intro: string;
  sections: GuideSection[];
  /** The service the page suggests, by id, and why. */
  serviceId: Service["id"];
  serviceReason: string;
  /** Official pages the facts were checked against. */
  sources: { label: string; href: string }[];
  /** ISO dates. Change `updated` only after checking the facts again. */
  published: string;
  updated: string;
};

export const guides: Guide[] = [
  {
    slug: "app-store-rejection",
    label: "App rejected by Apple or Google",
    searchTitle: "App rejected by Apple or Google Play? What to do next",
    searchDescription:
      "Why app stores reject AI-built apps, what to do first, and how I got my own app through one Apple and one Google rejection.",
    heading: "Your app was rejected. Here’s what to do next.",
    intro:
      "A rejection is usually a list of things to fix, not a final no. Find the exact rule the reviewer named, work out whether the cause is your code, your store settings, or a misunderstanding, then fix it or reply with evidence. I’ve done both for my own app.",
    sections: [
      {
        title: "Two rejections of my own app",
        paragraphs: [
          "Council AI Advisors is my own product, live on the App Store and Google Play. Both stores have turned a version down.",
        ],
        items: [
          {
            title: "Google Play: the icon didn’t match",
            body: "Google rejected the first public release in September 2026 under its Misleading Claims policy. The icon on the phone was different from the one in the store listing. I had replaced the main icon, but Android builds its icon from separate layers, and those were still the template’s. I replaced the layers and resubmitted the same day. The app was live the next day.",
          },
          {
            title: "App Store: a purchase failed during review",
            body: "Apple sent back an update the same month under guideline 2.1(b), because a purchase failed on the reviewer’s iPad. I traced that exact attempt in my logs and checked the products and agreements. Everything on my side was in order, so I concluded the store’s test purchase system had failed. I replied with the evidence and resubmitted the same build, unchanged. That version went live.",
          },
        ],
      },
      {
        title: "What to do first",
        items: [
          {
            title: "Find the exact rule",
            body: "Apple names a guideline number, and Google names a policy. Read that section itself, not only the message.",
          },
          {
            title: "Repeat what the reviewer did",
            body: "Use the same kind of device, a new account, and the version you submitted. Your own phone, already signed in, hides many problems.",
          },
          {
            title: "Decide which kind of problem it is",
            body: "It can be in the code, in the store settings, or in what the reviewer understood. Each needs a different answer, and only the first always needs a new build.",
          },
          {
            title: "Reply clearly, then resubmit",
            body: "Say what you changed or what you found, and how to check it. Resubmitting without fixing or explaining anything usually gets the same answer.",
          },
        ],
      },
      {
        title: "Common reasons, in plain English",
        items: [
          {
            title: "The reviewer couldn’t get in",
            body: "If your app has a login, Apple asks for a demo account and a backend that is switched on. (2.1)",
          },
          {
            title: "There’s no way to delete an account",
            body: "If people can create an account in the app, they must be able to delete it in the app. (5.1.1)",
          },
          {
            title: "Google sign-in is the only option",
            body: "Apps that use a social login usually have to offer a privacy-friendly one too. Sign in with Apple is the common choice. (4.8)",
          },
          {
            title: "Digital features are sold outside the store",
            body: "Unlocking features or subscriptions inside an iPhone app generally has to use Apple’s in-app purchase. There are exceptions, and some depend on the country. (3.1)",
          },
          {
            title: "Permission requests are vague",
            body: "When the app asks for the camera, photos, or location, the message must clearly say what it will do with them. Ask only for what the app needs. (5.1.1)",
          },
          {
            title: "It feels like a website in a box",
            body: "Apple expects more than a repackaged website. An app that only wraps your web pages is at risk. (4.2)",
          },
        ],
      },
      {
        title: "Google Play can stop you before review",
        paragraphs: [
          "If you have a personal developer account created after November 13, 2023, Google asks for a closed test first: at least 12 testers, opted in for 14 days in a row. Plan for it early, because no code change makes it shorter.",
          "Nobody can promise an approval. Apple and Google make that decision. What an engineer can do is find the real cause and give the reviewer less to object to.",
        ],
      },
    ],
    serviceId: "consultation",
    serviceReason:
      "One rejection is one specific problem, so this is usually the place to start. Send me the message from the store. If you want the whole launch handled, that’s Ship My App.",
    sources: [
      {
        label: "Apple: App Review Guidelines",
        href: "https://developer.apple.com/app-store/review/guidelines/",
      },
      {
        label: "Google Play: Misleading Claims policy",
        href: "https://support.google.com/googleplay/android-developer/answer/9888077",
      },
      {
        label: "Google Play: testing rules for new personal accounts",
        href: "https://support.google.com/googleplay/android-developer/answer/14151465",
      },
    ],
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "fix-lovable-app",
    label: "Fix or launch a Lovable app",
    searchTitle: "Help with a Lovable app: fix it, finish it, launch it",
    searchDescription:
      "Stuck with a Lovable app? What usually breaks, whether you can keep your code, and how to get from prototype to web, App Store, and Google Play.",
    heading: "Your Lovable app is almost there. I can help with the rest.",
    intro:
      "You can usually keep what Lovable built. The code can be exported, so an engineer can find the cause of a bug, fix it, and prepare the app for real customers. Starting over is the exception, not the default.",
    sections: [
      {
        title: "From a Lovable prototype to both app stores",
        paragraphs: [
          "I worked on a project that began as a Lovable prototype. The prototype had done its job: it showed what the product should be. It needed to become a proper phone app, so I built it in React Native and launched it on the App Store and Google Play.",
          "That was the right time to rebuild, because the prototype was becoming a phone app. If your app is staying on the web, I’d normally repair the code you have.",
        ],
      },
      {
        title: "Where Lovable apps get stuck",
        items: [
          {
            title: "Each fix breaks something else",
            body: "Prompting works on what you can describe. When the real cause is somewhere else in the code, every new prompt moves the problem around.",
          },
          {
            title: "It works in the preview, but not on your domain",
            body: "Check the settings that differ between the two: login addresses, secret keys, and connections to other services.",
          },
          {
            title: "People can see data that isn’t theirs",
            body: "Hiding something on the screen doesn’t protect it. The database needs its own rules about who can read and change each record.",
          },
          {
            title: "Payments work in testing, then access goes missing",
            body: "Your app has to hear from the payment provider that the money arrived, even if the customer closed the page.",
          },
        ],
      },
      {
        title: "Can an engineer work on my Lovable code?",
        paragraphs: [
          "Yes. Lovable can sync a project with GitHub, where changes go both ways, or let you download the code. With GitHub, I can work on the code while you still see the project in Lovable.",
          "Lovable also has its own security checks, and they’re worth running. Its documentation says plainly that they can’t replace a full security review, which matters if your app holds private data or takes payments.",
        ],
      },
      {
        title: "Do I still need an engineer for a phone app?",
        paragraphs: [
          "Not always. As of December 2026, Lovable can build iPhone and Android apps itself. The feature is in beta and uses Expo and React Native, the same tools I use. If your app is simple, try that first.",
          "An engineer helps when the app needs something Lovable can’t build, when a store rejects it, or when payments, logins, and existing customers have to keep working while it changes.",
        ],
      },
    ],
    serviceId: "fix-my-app",
    serviceReason:
      "For a Lovable app with problems you can already see. If you’d rather know what’s wrong before paying for fixes, start with a Code Review.",
    sources: [
      {
        label: "Lovable: sync your project with GitHub",
        href: "https://docs.lovable.dev/integrations/github",
      },
      {
        label: "Lovable: security overview",
        href: "https://docs.lovable.dev/features/security",
      },
      {
        label: "Lovable: iPhone and Android apps",
        href: "https://docs.lovable.dev/features/mobile-apps",
      },
    ],
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "code-review-before-launch",
    label: "Code review before launch",
    searchTitle: "Code review for AI-built apps before you launch",
    searchDescription:
      "Six checks you can do yourself before launching an AI-built app, and what an engineer looks at in a fixed-price code review.",
    heading: "Is your AI-built app ready for real customers?",
    intro:
      "An app can look finished and still show one customer another customer’s data, or lose a payment. You can catch some of that yourself in an afternoon. A code review looks for the problems you can’t see from the screen.",
    sections: [
      {
        title: "Six checks you can do yourself",
        paragraphs: [
          "No code needed. Use your live site, not the preview, and only accounts and data that belong to you.",
        ],
        items: [
          {
            title: "Use two accounts",
            body: "Create something private in the first one. Copy the page’s address, sign in with the second account, and open it. You should be refused.",
          },
          {
            title: "Open private pages while signed out",
            body: "Paste the address of a private or admin page into a private browser window. You should see the login page and nothing else.",
          },
          {
            title: "Interrupt a payment",
            body: "In your payment provider’s test mode, pay and close the tab right away. Sign in again. You should have what you paid for, once.",
          },
          {
            title: "Click twice",
            body: "Double-click the buttons that pay, book, or send. You should get one order, one booking, one message.",
          },
          {
            title: "Reset a password",
            body: "Do it on the live site with a new account. The email should arrive, and its link should lead to your own domain.",
          },
          {
            title: "Find your backup",
            body: "Ask what would happen if the data disappeared today. If you can’t say where the copy is and how to restore it, that comes before launch.",
          },
        ],
      },
      {
        title: "What those checks can’t show you",
        items: [
          {
            title: "Whether the database protects itself",
            body: "The screen can refuse a visitor while the data behind it stays open to anyone who asks directly.",
          },
          {
            title: "Whether secret keys are exposed",
            body: "A key that ends up in the browser can be read by every visitor.",
          },
          {
            title: "Whether it will stay fast",
            body: "A page that loads every record feels fine with ten customers and slow with ten thousand.",
          },
          {
            title: "Whether it’s safe to keep building on",
            body: "The same rule copied into five places will be changed in four of them.",
          },
        ],
      },
      {
        title: "What you get from my review",
        paragraphs: [
          "First we agree which part of the app to look at. I review its architecture, code quality, performance, and production readiness. You learn what’s solid, what’s risky, and what stands between you and launch.",
          "A review covers the part we agree on and lowers your risk. It isn’t a guarantee that nothing will ever go wrong, and it isn’t a formal security certification.",
        ],
      },
    ],
    serviceId: "code-review",
    serviceReason:
      "For an app that works, when you want to know if it’s ready. If you already know what’s broken, go straight to Fix My App.",
    sources: [],
    published: "2026-12-27",
    updated: "2026-12-27",
  },
];

export const guidePath = (slug: string) => `/${slug}`;
