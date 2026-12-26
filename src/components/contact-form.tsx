"use client";

import { useEffect, useRef, useState } from "react";
import {
  formatPrice,
  priceLabel,
  serviceHash,
  services,
} from "@/content/services";
import {
  composeEmail,
  contactFields,
  mailtoLink,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-form";

const emptyForm: ContactValues = { name: "", email: "", message: "" };

const UNDECIDED = "Not sure yet";
const serviceOptions = [
  { id: "ask-undecided", name: UNDECIDED },
  ...services.map(({ id, name }) => ({ id: serviceHash(id), name })),
];

type CopyState = "idle" | "copied" | "failed";

const copyLabels: Record<CopyState, string> = {
  idle: "Copy message",
  copied: "Copied",
  failed: "Couldn’t copy. Select the text above instead.",
};

export function ContactForm({ email }: { email: string }) {
  const [values, setValues] = useState(emptyForm);
  const [service, setService] = useState(UNDECIDED);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isComposed, setIsComposed] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const fallbackRef = useRef<HTMLDivElement>(null);
  const selectedService = services.find(({ name }) => name === service);

  // The fallback appears below the button, which is often off screen.
  useEffect(() => {
    if (isComposed) fallbackRef.current?.scrollIntoView({ block: "nearest" });
  }, [isComposed]);

  // Links in the services list point at a service's radio button, so the browser
  // scrolls here and this selects it.
  useEffect(() => {
    function selectFromHash() {
      const id = window.location.hash.slice(1);
      const option = serviceOptions.find((item) => item.id === id);
      if (option) setService(option.name);
    }
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    setIsComposed(false);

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
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    // TODO: replace with a request once the contact backend exists.
    setIsComposed(true);
    setCopyState("idle");
    window.location.assign(mailtoLink(email, composeEmail(values, service)));
  }

  async function copyMessage() {
    const { subject, body } = composeEmail(values, service);
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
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
      "mt-2 block w-full rounded-lg border border-control bg-white px-4 py-3 leading-normal transition-colors placeholder:text-muted hover:border-ink aria-invalid:border-problem aria-invalid:ring-1 aria-invalid:ring-problem",
  });

  return (
    // POST keeps form values out of the URL if submitted before hydration.
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-title"
      className="space-y-6 self-start rounded-xl bg-white p-5 text-ink [--focus-ring:var(--color-ink)] sm:p-9"
    >
      <fieldset>
        <legend className="font-medium">What do you need?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {serviceOptions.map(({ id, name }) => (
            <label
              key={id}
              className="relative flex min-h-11 cursor-pointer items-center rounded-lg border border-control px-3.5 text-small font-medium transition-colors hover:border-ink has-checked:border-ink has-checked:bg-butter has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input
                id={id}
                type="radio"
                name="service"
                value={name}
                checked={service === name}
                onChange={() => {
                  setService(name);
                  setIsComposed(false);
                }}
                className="absolute inset-0 scroll-mt-48 cursor-pointer appearance-none outline-none"
              />
              {name}
            </label>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-small text-muted">
          {selectedService
            ? `${priceLabel(selectedService.startingAt)} ${formatPrice(selectedService.price)}. ${selectedService.bestFor}`
            : "Describe the problem and we’ll work out which service fits."}
        </p>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Your name" error={errors.name}>
          <input type="text" autoComplete="name" {...controlProps("name")} />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" {...controlProps("email")} />
        </Field>
      </div>

      <Field name="message" label="Tell me about your app and what you need" error={errors.message}>
        <textarea
          rows={6}
          placeholder="I built a booking app in Lovable. Payments work in test mode, but…"
          {...controlProps("message")}
        />
      </Field>

      <div>
        <button
          type="submit"
          className="min-h-13 w-full cursor-pointer rounded-lg bg-ink px-6 py-3 font-medium text-white transition-[background-color,scale] active:scale-[0.99] hover:bg-ink-soft"
        >
          Continue in your email app
        </button>
        <p className="mt-3 max-w-[52ch] text-small text-muted">
          This opens an email to me with your answers filled in. Nothing is sent
          until you press send there.
        </p>

        <div role="status">
          {isComposed && (
            <div
              ref={fallbackRef}
              className="mt-6 scroll-mb-6 rounded-lg border border-line bg-paper p-4 sm:p-5"
            >
              <p className="font-medium">Didn’t your email app open?</p>
              <p className="mt-1">
                Copy your message and send it to{" "}
                <strong className="font-medium">{email}</strong>.
              </p>
              <button
                type="button"
                onClick={copyMessage}
                className="mt-3 min-h-11 cursor-pointer rounded-lg border border-ink px-4 text-small font-medium transition-colors hover:bg-butter"
              >
                {copyLabels[copyState]}
              </button>
            </div>
          )}
        </div>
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
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-2 text-small font-medium leading-snug text-problem"
        >
          {error}
        </p>
      )}
    </div>
  );
}
