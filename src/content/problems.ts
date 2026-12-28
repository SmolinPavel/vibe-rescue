type Problem = {
  symptom: string;
  diagnosis: string;
};

/**
 * What founders notice, and what is usually behind it. Missing bookings and leaked
 * data are left to the example app, which shows both.
 */
export const problems: Problem[] = [
  {
    symptom: "Every AI fix breaks something else",
    diagnosis:
      "The app has outgrown what the tool can keep in view. Each new prompt patches a symptom and leaves the cause in place.",
  },
  {
    symptom: "It works in the preview, but not on your domain",
    diagnosis:
      "Often a setting only exists inside the builder: a secret key, a login address, a database connection.",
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
