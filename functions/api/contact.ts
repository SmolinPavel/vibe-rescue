// Cloudflare Pages Function behind the contact form. Sends the message through Resend.
//
// Settings (Cloudflare Pages > Settings > Variables and secrets):
//   RESEND_API_KEY  required
//   CONTACT_FROM    optional, a sender on a domain verified in Resend
//   CONTACT_TO      optional, defaults to the address shown on the site
import { services } from "../../src/content/services";
import { site } from "../../src/content/site";
import {
  composeEmail,
  HONEYPOT,
  UNDECIDED,
  validateContact,
} from "../../src/lib/contact-form";

type Env = {
  RESEND_API_KEY?: string;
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
