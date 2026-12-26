/** Problems hidden in Tidepool, the made-up app in the example. */
export type FindingId = "spot" | "payment" | "privacy";

export type Finding = {
  id: FindingId;
  title: string;
  /** What it costs the business, in plain English. */
  impact: string;
  cause: string;
  fixedTitle: string;
  fix: string;
};

export const findings: Finding[] = [
  {
    id: "spot",
    title: "Two families can book the last spot",
    impact: "Both pay. One arrives at a class with no room for them.",
    cause:
      "The app checks for space, then waits for the payment. Nothing holds the spot in between.",
    fixedTitle: "The last spot sells once",
    fix: "The app now holds a spot from the moment someone starts to pay.",
  },
  {
    id: "payment",
    title: "Maya paid, but her booking is missing",
    impact: "Her card was charged. The school doesn’t know she’s coming.",
    cause:
      "Payment and booking are saved separately. The second step failed, and nothing noticed.",
    fixedTitle: "Every payment has a booking",
    fix: "If saving fails, the app now tries again until the two match.",
  },
  {
    id: "privacy",
    title: "Maya can see another family’s booking",
    impact: "Names and phone numbers are visible to other customers.",
    cause:
      "The app asks for bookings without checking whose they are. Nothing crashes, so it’s easy to miss.",
    fixedTitle: "Bookings are private",
    fix: "The database now returns only the bookings that belong to her.",
  },
];
