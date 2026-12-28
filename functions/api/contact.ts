// Cloudflare Pages Function behind the contact form. Sends the message through Resend.
//
// Settings (Cloudflare Pages > Settings > Variables and secrets):
//   RESEND_API_KEY  required
//   TURNSTILE_SECRET_KEY  optional, turns the bot check on. The build then needs
//                   NEXT_PUBLIC_TURNSTILE_SITE_KEY, or every message is refused.
//   CONTACT_FROM    optional, a sender on a domain verified in Resend
//   CONTACT_TO      optional, defaults to the address shown on the site
import { services } from "../../src/content/services";
import { site } from "../../src/content/site";
import {
  BOT_CHECK_TOKEN,
  composeEmail,
  HONEYPOT,
  UNDECIDED,
  validateContact,
} from "../../src/lib/contact-form";

type Env = {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_FROM?: string;
  CONTACT_TO?: string;
};

const DEFAULT_FROM = "Vibe Rescue <contact@pavelsmolin.com>";

async function readFields(request: Request): Promise<Record<string, unknown>> {
  const isJson = request.headers
    .get("content-type")
    ?.includes("application/json");
  try {
    const body: unknown = isJson
      ? await request.json()
      : Object.fromEntries(await request.formData());
    return body && typeof body === "object"
      ? (body as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

const asText = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

/** Asks Turnstile whether the token is real. Each token is accepted once. */
async function passesBotCheck(
  token: string,
  secret: string,
  ip: string | null,
): Promise<boolean> {
  if (!token) return false;
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          secret,
          response: token,
          ...(ip && { remoteip: ip }),
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    const result = (await response.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };
    if (!result.success) {
      console.warn("Turnstile rejected a message", result["error-codes"]);
    }
    return result.success === true;
  } catch (error) {
    console.error("Could not reach Turnstile", error);
    return false;
  }
}

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const wantsJson = request.headers.get("accept")?.includes("application/json");
  const respond = (status: number, code: string) => {
    if (wantsJson) {
      return Response.json({ ok: status === 200, code }, { status });
    }
    // Submitted before the page's JavaScript loaded.
    const text =
      status === 200
        ? "Your message was sent. I’ll reply by email."
        : `Your message wasn’t sent. Please email ${site.email} instead.`;
    return new Response(text, {
      status,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  };

  const fields = await readFields(request);
  const values = {
    name: asText(fields.name),
    email: asText(fields.email),
    message: asText(fields.message),
  };

  // Rejected openly, so a person whose browser filled the hidden field still
  // learns that the message wasn't sent.
  if (
    asText(fields[HONEYPOT]) ||
    Object.keys(validateContact(values)).length > 0
  ) {
    return respond(422, "invalid");
  }
  if (!env.RESEND_API_KEY) return respond(503, "not_configured");
  if (
    env.TURNSTILE_SECRET_KEY &&
    !(await passesBotCheck(
      asText(fields[BOT_CHECK_TOKEN]),
      env.TURNSTILE_SECRET_KEY,
      request.headers.get("cf-connecting-ip"),
    ))
  ) {
    return respond(403, "bot_check_failed");
  }

  const service =
    services.find(({ name }) => name === fields.service)?.name ?? UNDECIDED;
  const { subject, body } = composeEmail(values, service);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM || DEFAULT_FROM,
        to: [env.CONTACT_TO || site.email],
        reply_to: values.email,
        subject,
        text: body,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Resend rejected the message", response.status);
      return respond(502, "send_failed");
    }
  } catch (error) {
    console.error("Could not reach Resend", error);
    return respond(502, "send_failed");
  }
  return respond(200, "sent");
}
