/**
 * The fictional app in the hero. Each row pairs what a founder sees on screen
 * with the problem an engineer would find behind it.
 */
export type InspectionRow = {
  label: string;
  detail: string;
  status: string;
  finding: string;
  cause: string;
};

export const inspectedApp = {
  name: "Tidepool Swim School",
  rows: [
    {
      label: "Welcome back, Maya",
      detail: "Signed in",
      status: "Online",
      finding: "Refreshing logs her out",
      cause: "The login session is never saved.",
    },
    {
      label: "Saturday beginners",
      detail: "10:00, shallow pool",
      status: "1 spot left",
      finding: "Two people can book the last spot",
      cause: "Nothing holds the spot while someone pays.",
    },
    {
      label: "Payment received",
      detail: "Card ending 4242",
      status: "$24.00",
      finding: "Paid, but the booking can vanish",
      cause: "A failed save after payment goes unnoticed.",
    },
    {
      label: "Your bookings",
      detail: "Booking no. 1042",
      status: "View",
      finding: "Anyone can open booking no. 1041",
      cause: "The server never checks whose booking it is.",
    },
  ] satisfies InspectionRow[],
};
