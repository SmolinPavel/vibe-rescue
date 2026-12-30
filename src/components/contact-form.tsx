"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  formatPrice,
  priceLabel,
  serviceHash,
  services,
  UNDECIDED_ID,
} from "@/content/services";
import { site } from "@/content/site";
import {
  BOT_CHECK_TOKEN,
  composeEmail,
  contactFields,
  HONEYPOT,
  mailtoLink,
  UNDECIDED,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-form";
import { BotCheck, type BotCheckHandle } from "./bot-check";
import { CheckIcon, MarkerIcon } from "./icons";

const emptyForm: ContactValues = { name: "", email: "", message: "" };

const serviceOptions = [
  { id: serviceHash(UNDECIDED_ID), name: UNDECIDED, price: "" },
  ...services.map(({ id, name, price, startingAt }) => ({
    id: serviceHash(id),
    name,
    price: `${startingAt ? "from " : ""}${formatPrice(price)}`,
  })),
];

/** Kept for this browser tab only, so a reload doesn't lose a half-written message. */
const DRAFT_KEY = "contact-draft";

type Draft = { values: ContactValues; service: string };

function readDraft(): Draft | null {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
    if (!draft) return null;
    const text = (value: unknown) => (typeof value === "string" ? value : "");
    return {
      values: {
        name: text(draft.values?.name),
        email: text(draft.values?.email),
        message: text(draft.values?.message),
      },
      service:
        serviceOptions.find(({ name }) => name === draft.service)?.name ??
        UNDECIDED,
    };
  } catch {
    return null;
  }
}

/** Storage can be full or blocked. The form works without it. */
function saveDraft(draft: Draft | null) {
  try {
    if (draft) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    else sessionStorage.removeItem(DRAFT_KEY);
  } catch {}
}

type SendState = "idle" | "sending" | "sent" | "failed";
type CopyState = "idle" | "copied" | "failed";

const copyLabels: Record<CopyState, string> = {
  idle: "Copy message",
  copied: "Copied",
  failed: "Couldn’t copy. Select your text above instead.",
};

const panel =
  "relative rounded-xl bg-white p-5 text-ink [--focus-ring:var(--color-ink)] sm:p-9";
const smallButton =
  "inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-ink px-4 text-small font-medium transition-colors hover:bg-butter";

/** Where links that ask about a service land: the top of the form. */
function Anchors() {
  return serviceOptions.map(({ id }) => (
    <span key={id} id={id} className="absolute top-0 scroll-mt-4" />
  ));
}

export function ContactForm({ email }: { email: string }) {
  const [values, setValues] = useState(emptyForm);
  const [service, setService] = useState(UNDECIDED);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sendState, setSendState] = useState<SendState>("idle");
  const [copyState, setCopyState] = useState<CopyState>("idle");

  /** The answers that were sent, shown back so a wrong address gets noticed. */
  const [sentValues, setSentValues] = useState(emptyForm);
  /** Set when a link in the services list chose the service. */
  const [cameFromService, setCameFromService] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const focusAfterReturn = useRef<ContactField | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const sentTitleRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const botCheckRef = useRef<BotCheckHandle>(null);
  const selectedService = services.find(({ name }) => name === service);

  useEffect(() => {
    // The failure notice appears below the button, which is often off screen.
    if (sendState === "failed") {
      resultRef.current?.scrollIntoView({ block: "nearest" });
    }
    // The form is replaced, so focus has to move to what took its place.
    if (sendState === "sent") sentTitleRef.current?.focus();
    if (sendState === "idle" && focusAfterReturn.current) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${focusAfterReturn.current}"]`)
        ?.focus();
      focusAfterReturn.current = null;
    }
  }, [sendState]);

  // Links in the services list point at an anchor above the form, so the browser
  // scrolls there and this selects the service.
  useEffect(() => {
    function selectFromHash(hash: string) {
      const option = serviceOptions.find(({ id }) => `#${id}` === hash);
      if (!option) return false;
      setService(option.name);
      setCameFromService(true);
      saveDraft({
        values: readDraft()?.values ?? emptyForm,
        service: option.name,
      });
      return true;
    }
    function restore() {
      const draft = readDraft();
      if (!draft) return void selectFromHash(window.location.hash);
      setValues(draft.values);
      setService(draft.service);
    }
    // Following the same link twice doesn't change the address, so listen for the
    // click instead of the address.
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element).closest?.("a[href^='#']");
      if (link && selectFromHash(link.getAttribute("href")!)) {
        setSendState((state) => (state === "sending" ? state : "idle"));
      }
    }
    restore();
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function selectService(name: string) {
    setService(name);
    setSendState("idle");
    saveDraft({ values, service: name });
  }

  /** Brings the form back after a sent message, with the given answers in it. */
  function returnToForm(nextValues: ContactValues, focus: ContactField) {
    setValues(nextValues);
    saveDraft({ values: nextValues, service });
    focusAfterReturn.current = focus;
    setSendState("idle");
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    setSendState("idle");
    saveDraft({ values: next, service });

    // Clear or update an error while it's being corrected, but never add new ones mid-typing.
    if (errors[field]) {
      setErrors({ ...errors, [field]: validateContact(next)[field] });
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendState === "sending") return;
    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    const firstInvalid = contactFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setSendState("sending");
    setCopyState("idle");
    try {
      const token = await botCheckRef.current?.getToken();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          ...values,
          service,
          [HONEYPOT]: honeypotRef.current?.value ?? "",
          [BOT_CHECK_TOKEN]: token ?? "",
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.code);
      saveDraft(null);
      setSentValues(values);
      setValues({ ...values, message: "" });
      setSendState("sent");
    } catch {
      botCheckRef.current?.reset();
      setSendState("failed");
    }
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
    readOnly: sendState === "sending",
    required: true,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby":
      [
        errors[field] && `${field}-error`,
        field === "message" && "message-hint message-safety",
      ]
        .filter(Boolean)
        .join(" ") || undefined,
    className:
      "mt-2 block w-full rounded-lg border border-control bg-white px-4 py-3 leading-normal transition-colors placeholder:text-muted hover:border-ink aria-invalid:border-problem aria-invalid:ring-1 aria-invalid:ring-problem",
  });

  if (sendState === "sent") {
    return (
      <div className={panel}>
        <Anchors />
        <CheckIcon className="size-8 text-fixed" />
        <h3
          ref={sentTitleRef}
          tabIndex={-1}
          className="title mt-3 scroll-mt-32 outline-none"
        >
          Your message was sent
        </h3>
        <p className="mt-2">
          Thank you. I’ll reply to{" "}
          <strong className="font-semibold wrap-anywhere">
            {sentValues.email.trim()}
          </strong>
          , usually {site.replyTime}. Please check that the address is right.
        </p>
        <div className="mt-6 border-t border-line pt-5">
          <p className="font-medium">What you sent</p>
          <p className="mt-1 text-small text-muted">Service: {service}</p>
          <p
            tabIndex={0}
            role="group"
            aria-label="Your message"
            className="mt-2 max-h-60 overflow-y-auto whitespace-pre-wrap text-muted wrap-anywhere"
          >
            {sentValues.message.trim()}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => returnToForm(sentValues, "email")}
            className={smallButton}
          >
            Wrong address? Send again
          </button>
          <button
            type="button"
            onClick={() => returnToForm(values, "message")}
            className={smallButton}
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    // POST keeps form values out of the URL if submitted before hydration.
    <form
      ref={formRef}
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={handleSubmit}
      onFocusCapture={() => botCheckRef.current?.start()}
      aria-labelledby="contact-title"
      className={`space-y-6 ${panel}`}
    >
      <Anchors />
      {cameFromService && selectedService && (
        <p className="border-b border-line pb-5">
          You’re asking about{" "}
          <strong className="font-semibold">{selectedService.name}</strong>,{" "}
          {priceLabel(selectedService.startingAt).toLowerCase()}{" "}
          {formatPrice(selectedService.price)}.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Your name" error={errors.name}>
          <input type="text" autoComplete="name" {...controlProps("name")} />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" {...controlProps("email")} />
        </Field>
      </div>

      <div>
        <Field
          name="message"
          label="Tell me about your app and what you need"
          hint="What does your app do? What did you build it with? What goes wrong, and when?"
          error={errors.message}
        >
          <textarea
            rows={6}
            placeholder="I built a booking app in Lovable. Payments work in test mode, but…"
            {...controlProps("message")}
          />
        </Field>
        <p id="message-safety" className="mt-2 text-small text-muted">
          Please don’t include passwords or secret keys. I don’t need them to
          reply.
        </p>
      </div>

      <fieldset>
        <legend className="font-medium">
          Do you have a service in mind?{" "}
          <span className="font-normal text-muted">Optional</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {serviceOptions.map(({ id, name, price }) => (
            <label
              key={id}
              className="relative flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-control px-3.5 text-small font-medium transition-colors hover:border-ink has-checked:border-ink has-checked:bg-butter has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input
                type="radio"
                name="service"
                value={name}
                checked={service === name}
                disabled={sendState === "sending"}
                onChange={() => selectService(name)}
                className="absolute inset-0 cursor-pointer appearance-none outline-none"
              />
              {name}
              {price && <span className="font-normal">{price}</span>}
            </label>
          ))}
        </div>
      </fieldset>

      <div hidden>
        <label htmlFor={HONEYPOT}>Leave this empty</label>
        <input
          ref={honeypotRef}
          id={HONEYPOT}
          name={HONEYPOT}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <BotCheck ref={botCheckRef} />

      <div>
        <button
          type="submit"
          aria-disabled={sendState === "sending"}
          className="min-h-13 w-full cursor-pointer rounded-lg bg-ink px-6 py-3 font-medium text-white transition-[background-color,scale] active:scale-[0.99] hover:bg-ink-soft"
        >
          {sendState === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="mt-3 max-w-[52ch] text-small text-muted">
          I usually reply {site.replyTime}, to the email address you enter
          above. Only I see your message.{" "}
          <Link
            href={site.privacyPath}
            className="underline decoration-control underline-offset-4 hover:text-ink"
          >
            Privacy
          </Link>
        </p>

        <div role="status">
          {sendState === "failed" && (
            <div
              ref={resultRef}
              className="mt-6 scroll-mb-6 rounded-lg border border-problem p-4 sm:p-5"
            >
              <p className="flex items-center gap-2.5 font-semibold text-problem">
                <MarkerIcon className="size-3 shrink-0" />
                Your message wasn’t sent
              </p>
              <p className="mt-1">
                Your answers are still here. Try again, or send them to{" "}
                <strong className="font-medium">{email}</strong> yourself.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={mailtoLink(email, composeEmail(values, service))}
                  className={smallButton}
                >
                  Open in my email app
                </a>
                <button
                  type="button"
                  onClick={copyMessage}
                  className={smallButton}
                >
                  {copyLabels[copyState]}
                </button>
              </div>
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
  hint?: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ name, label, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-small text-muted">
          {hint}
        </p>
      )}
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
