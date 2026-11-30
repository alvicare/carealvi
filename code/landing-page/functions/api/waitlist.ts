/** Cloudflare Pages Function: privacy-gated ALVI One waitlist. */

interface Env {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
}

interface WaitlistPayload {
  name?: unknown;
  email?: unknown;
  termsAccepted?: unknown;
  privacyConsent?: unknown;
  termsVersion?: unknown;
  privacyVersion?: unknown;
}

const TERMS_VERSION = "2026-11-30";
const PRIVACY_VERSION = "2026-11-30";
const DEFAULT_ADMIN_EMAIL = "alvicarebot@gmail.com";

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

async function sendEmail(env: Env, to: string, subject: string, html: string) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `ALVICARE Waitlist <${env.RESEND_FROM_EMAIL || "waitlist@alvibot.com"}>`,
      to: [to],
      subject,
      html,
    }),
  });
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  if (!context.env.RESEND_API_KEY) {
    return json(
      {
        success: false,
        error: "The waitlist is temporarily unavailable. Please email alvicarebot@gmail.com instead.",
      },
      503
    );
  }

  if (!context.request.headers.get("content-type")?.includes("application/json")) {
    return json({ success: false, error: "Send the waitlist form as JSON." }, 415);
  }

  let payload: WaitlistPayload;
  try {
    payload = (await context.request.json()) as WaitlistPayload;
  } catch {
    return json({ success: false, error: "The waitlist request could not be read." }, 400);
  }

  if (payload.termsAccepted !== true || payload.privacyConsent !== true) {
    return json({ success: false, error: "Accept the Terms and consent notice before joining." }, 400);
  }
  if (payload.termsVersion !== TERMS_VERSION || payload.privacyVersion !== PRIVACY_VERSION) {
    return json({ success: false, error: "Please refresh the page and review the current Terms and Privacy Policy." }, 409);
  }

  const name = typeof payload.name === "string" ? payload.name.trim().slice(0, 100) : "";
  const email = typeof payload.email === "string" ? payload.email.trim().slice(0, 254) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, error: "Enter a valid email address." }, 400);
  }

  const referenceId = `ALVI-${new Date().getUTCFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const acceptedAt = new Date().toISOString();
  const safeName = escapeHtml(name || "Not provided");
  const safeEmail = escapeHtml(email);
  const safeId = escapeHtml(referenceId);
  const adminEmail = DEFAULT_ADMIN_EMAIL;

  const adminHtml = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1e2023;line-height:1.6">
    <h2 style="color:#0b4f4a">New ALVICARE waitlist request</h2>
    <p><strong>Reference:</strong> ${safeId}</p>
    <p><strong>Name:</strong> ${safeName}</p>
    <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
    <p><strong>Terms accepted:</strong> ${TERMS_VERSION}</p>
    <p><strong>Privacy consent:</strong> ${PRIVACY_VERSION}</p>
    <p><strong>Recorded by server (UTC):</strong> ${acceptedAt}</p>
    <p>This is an expression of interest only. No order or reservation was created.</p>
  </body></html>`;

  let adminResponse: Response;
  try {
    adminResponse = await sendEmail(context.env, adminEmail, `ALVI waitlist request ${referenceId}`, adminHtml);
  } catch {
    return json({ success: false, error: "We couldn’t send your request. Please try again or email alvicarebot@gmail.com." }, 502);
  }
  if (!adminResponse.ok) {
    return json({ success: false, error: "We couldn’t send your request. Please try again or email alvicarebot@gmail.com." }, 502);
  }

  const confirmationHtml = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1e2023;line-height:1.6">
    <h2 style="color:#0b4f4a">Thanks for contacting ALVICARE</h2>
    <p>${name ? `Hello ${safeName}, ` : ""}we received your waitlist request.</p>
    <p><strong>Reference:</strong> ${safeId}</p>
    <p>This is an expression of interest only; it is not an order or a guaranteed product reservation. We will use your contact details only to handle this request. You can ask us to withdraw or delete it by emailing <a href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a>.</p>
    <p><a href="https://alvibot.com/privacy">Privacy Policy</a> · <a href="https://alvibot.com/terms">Terms of Use</a></p>
  </body></html>`;

  let confirmationEmailSent = false;
  try {
    const confirmationResponse = await sendEmail(context.env, email, `ALVICARE waitlist request ${referenceId}`, confirmationHtml);
    confirmationEmailSent = confirmationResponse.ok;
  } catch {
    // The team request is already delivered. The UI reports the acknowledgement separately.
  }

  return json({ success: true, referenceId: referenceId, confirmationEmailSent });
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
