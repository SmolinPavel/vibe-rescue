export const problems = [
  {
    symptom: "Every AI fix breaks something else",
    diagnosis:
      "The app has outgrown what the tool can keep in view, and nothing checks the parts that already worked. I find the root cause, fix it once, and add tests around it so it stays fixed.",
  },
  {
    symptom: "It works in the preview but not on your domain",
    diagnosis:
      "Usually a setting that only exists inside the builder: an environment variable, a login redirect, a database connection. I get the live version configured properly.",
  },
  {
    symptom: "Customers pay and don't get access",
    diagnosis:
      "The payment provider confirms the charge, but your app misses the message or handles it wrong. I repair that connection and cover the cases where it fails halfway.",
  },
  {
    symptom: "One user can see another user's data",
    diagnosis:
      "The screens hide it, but the database doesn't. This is common when access rules were skipped or switched off to make an error go away. I put the rules where they can't be bypassed.",
  },
  {
    symptom: "The App Store rejected your build",
    diagnosis:
      "Often it's account deletion, in-app purchases, permissions, or privacy details. I work out what the reviewer is asking for, make the change, and help you resubmit.",
  },
  {
    symptom: "It was quick with ten users and crawls with more",
    diagnosis:
      "Pages often load far more data than they show, or ask the database the same question over and over. I measure where the time goes and fix the slow parts first.",
  },
] as const;
