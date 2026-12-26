export const contactFields = ["name", "email", "message"] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 20;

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
    errors.message = "Describe what's going wrong.";
  } else if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = "Add a little more detail. A sentence or two is enough.";
  }

  return errors;
}
