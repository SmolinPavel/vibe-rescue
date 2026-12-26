type Problem = { symptom: string; diagnosis: string };

export const commonProblems: Problem[] = [
  {
    symptom: "Every AI fix breaks something else",
    diagnosis:
      "The app has outgrown what the tool can keep in view, and nothing checks the parts that already worked. I look for the root cause first, then add tests around it so the next change is safer.",
  },
  {
    symptom: "It works in the preview, but not on your domain",
    diagnosis:
      "Often a setting only exists inside the builder: a secret key, a login address, a database connection. I find what’s missing and set up the live version properly.",
  },
];

export const moreProblems: Problem[] = [
  {
    symptom: "Customers pay and don’t get access",
    diagnosis:
      "The charge goes through, but your app misses the message that says so.",
  },
  {
    symptom: "People can see each other’s data",
    diagnosis:
      "The screens hide it and the database doesn’t. Access rules were skipped or switched off.",
  },
  {
    symptom: "The App Store said no",
    diagnosis:
      "Often it’s account deletion, in-app purchases, permissions, or privacy details.",
  },
  {
    symptom: "It was fast with ten users",
    diagnosis:
      "Pages load far more data than they show, and every new user makes it worse.",
  },
];
