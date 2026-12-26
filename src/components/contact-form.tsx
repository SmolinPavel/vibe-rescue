"use client";

import { useState } from "react";
import {
  contactFields,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-form";

const emptyForm: ContactValues = { name: "", email: "", message: "" };

export function ContactForm({ email }: { email: string }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [showNotice, setShowNotice] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    setShowNotice(false);

    // Clear or update an error while it's being corrected, but never add new ones mid-typing.
    if (errors[field]) {
      setErrors({ ...errors, [field]: validateContact(next)[field] });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    const firstInvalid = contactFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setShowNotice(false);
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    // TODO: send `values` to the contact backend once it exists.
    setShowNotice(true);
  }

  const controlProps = (field: ContactField) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: handleChange,
    required: true,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className:
      "mt-2 block w-full rounded-xl border-2 border-slate bg-white px-4 py-3 text-lg leading-normal placeholder:text-slate aria-invalid:border-alert",
  });

  return (
    // POST keeps form values out of the URL if submitted before hydration.
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-title"
      className="space-y-6 self-start rounded-3xl bg-white p-6 sm:p-10"
    >
      <Field name="name" label="Your name" error={errors.name}>
        <input type="text" autoComplete="name" {...controlProps("name")} />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input type="email" autoComplete="email" {...controlProps("email")} />
      </Field>
      <Field name="message" label="What's going wrong?" error={errors.message}>
        <textarea
          rows={6}
          placeholder="I built a booking app in Lovable. Payments work in test mode, but..."
          {...controlProps("message")}
        />
      </Field>
      <button
        type="submit"
        className="min-h-13 w-full cursor-pointer rounded-full bg-hull px-6 py-3 font-bold text-white transition-colors hover:bg-hull-soft"
      >
        Send message
      </button>
      <div role="status">
        {showNotice && (
          <p className="rounded-xl bg-fog p-4 text-base leading-normal">
            <strong>Your message was not sent.</strong> This form isn&apos;t
            connected yet. Please copy your message and email it to{" "}
            <a href={`mailto:${email}`} className="font-bold underline">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

type FieldProps = {
  name: ContactField;
  label: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ name, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-2 text-base font-semibold leading-snug text-alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
