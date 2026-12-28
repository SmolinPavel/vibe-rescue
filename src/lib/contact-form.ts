export const contactFields = ["name", "email", "message"] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 20;

export const maxLengths: Record<ContactField, number> = {
  name: 120,
  email: 200,
  message: 5000,
};

export const UNDECIDED = "Not sure yet";

/** Hidden field that people leave empty and simple bots fill in. */
export const HONEYPOT = "fax_number";

/** Carries the Turnstile token that `src/components/bot-check.tsx` gets. */
export const BOT_CHECK_TOKEN = "bot_check_token";

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email so I can reply.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Check your email. It should look like name@example.com.";
  }

  if (!values.message.trim()) {
    errors.message = "Describe your app and what you need.";
  } else if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = "Add a little more detail. A sentence or two is enough.";
  }

  for (const field of contactFields) {
    if (values[field].trim().length > maxLengths[field]) {
      const limit = maxLengths[field].toLocaleString("en-US");
      const length = values[field].trim().length.toLocaleString("en-US");
      errors[field] = `Keep this to ${limit} characters. It has ${length} now.`;
    }
  }

  return errors;
}

/** Builds the email, whether the site sends it or the visitor does. */
export function composeEmail(values: ContactValues, serviceName: string) {
  return {
    subject: `Vibe Rescue: ${serviceName}`,
    body: [
      values.message.trim(),
      "",
      `Service: ${serviceName}`,
      `Name: ${values.name.trim()}`,
      `Reply to: ${values.email.trim()}`,
    ].join("\n"),
  };
}

export function mailtoLink(
  to: string,
  { subject, body }: { subject: string; body: string },
) {
  const encodedBody = encodeURIComponent(body.replace(/\n/g, "\r\n"));
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`;
}
