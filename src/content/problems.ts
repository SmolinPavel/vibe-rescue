type Problem = {
  symptom: string;
  diagnosis: string;
  /** A guide that goes deeper, by slug. */
  guide?: { slug: string; label: string };
};

/** What founders notice, and what is usually behind it. */
export const problems: Problem[] = [
  {
    symptom: "Every AI fix breaks something else",
    diagnosis:
      "The app has outgrown what the tool can keep in view, and nothing checks the parts that already worked. Each new prompt patches a symptom and leaves the cause in place.",
  },
  {
    symptom: "It works in the preview, but not on your domain",
    diagnosis:
      "Often a setting only exists inside the builder: a secret key, a login address, a database connection.",
  },
  {
    symptom: "Customers pay and don’t get access",
    diagnosis:
      "The charge goes through, but your app misses the message that says so.",
  },
  {
    symptom: "People can see each other’s data",
    diagnosis:
      "The screens hide it and the database doesn’t. Access rules were skipped or switched off.",
    guide: {
      slug: "code-review-before-launch",
      label: "Check your app before launch",
    },
  },
  {
    symptom: "The App Store said no",
    diagnosis:
      "Often it’s account deletion, in-app purchases, permissions, or privacy details.",
    guide: {
      slug: "app-store-rejection",
      label: "What to do after a rejection",
    },
  },
  {
    symptom: "It was fast with ten users",
    diagnosis:
      "Pages load far more data than they show, and every new user makes it worse.",
  },
];
