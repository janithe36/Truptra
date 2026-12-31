import { createHmac, randomBytes } from "node:crypto";
import type { LeadRequestValidated } from "./schemas";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function generateLeadReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `TRP-${datePart}-${suffix}`;
}

export function buildIntentPrefix(intent: LeadRequestValidated["intent"]): string {
  if (intent === "PILOT_APPLICATION") return "[PILOT]";
  if (intent === "DEMO") return "[DEMO]";
  return "[INQUIRY]";
}

export interface DispatchResult {
  referenceId: string;
  emailSent: boolean;
  webhookSent: boolean;
}

async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Resend API responded with HTTP ${res.status}`);
  }
}

async function sendOptionalWebhook(params: {
  referenceId: string;
  lead: LeadRequestValidated;
  webhookUrl: string;
  webhookSecret?: string;
}): Promise<void> {
  const payload = JSON.stringify({
    referenceId: params.referenceId,
    submittedAt: new Date().toISOString(),
    intent: params.lead.intent,
    fullName: params.lead.fullName,
    restaurantName: params.lead.restaurantName,
    phone: `+91${params.lead.phone}`,
    email: params.lead.email,
    city: params.lead.city,
    outletCount: params.lead.outletCount,
    format: params.lead.format,
    currentPos: params.lead.currentPos,
    tableCount: params.lead.tableCount ?? null,
    painPoints: params.lead.painPoints ?? [],
    pilotReadiness: params.lead.pilotReadiness ?? null,
    notes: params.lead.notes,
    dpdpConsent: true,
  });

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Idempotency-Key": params.lead.idempotencyKey || params.referenceId,
  };

  if (params.webhookSecret) {
    const signature = createHmac("sha256", params.webhookSecret)
      .update(payload)
      .digest("hex");
    headers["X-Truptra-Signature"] = `sha256=${signature}`;
  }

  const res = await fetch(params.webhookUrl, {
    method: "POST",
    headers,
    body: payload,
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Lead webhook responded with HTTP ${res.status}`);
  }
}

/**
 * Dispatches verified lead to Resend (founder priority alert + applicant confirmation)
 * and optional HMAC-signed webhook sink. Throws on missing config or upstream failure.
 */
export async function dispatchLead(
  lead: LeadRequestValidated,
  referenceId: string = generateLeadReferenceId(),
): Promise<DispatchResult> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.LEADS_FROM_EMAIL?.trim();
  const toEmail = process.env.LEADS_TO_EMAIL?.trim();
  const webhookUrl = process.env.LEADS_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.LEADS_WEBHOOK_SECRET?.trim();

  if (!resendApiKey || !fromEmail || !toEmail) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const prefix = buildIntentPrefix(lead.intent);
  const founderSubject = `${prefix} ${lead.restaurantName} — ${lead.city}`;

  const founderText = [
    `Reference: ${referenceId}`,
    `Intent: ${lead.intent}`,
    `Name: ${lead.fullName}`,
    `Restaurant: ${lead.restaurantName}`,
    `Phone: +91${lead.phone}`,
    `Email: ${lead.email}`,
    `City: ${lead.city}`,
    `Outlets: ${lead.outletCount}`,
    `Format: ${lead.format}`,
    lead.currentPos ? `Current POS: ${lead.currentPos}` : null,
    lead.tableCount ? `Tables: ${lead.tableCount}` : null,
    lead.pilotReadiness ? `Timeline: ${lead.pilotReadiness}` : null,
    lead.painPoints && lead.painPoints.length > 0
      ? `Pain points: ${lead.painPoints.join(", ")}`
      : null,
    lead.notes ? `Notes: ${lead.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const founderHtml = `
    <h2>${escapeHtml(founderSubject)}</h2>
    <p><strong>Reference:</strong> ${escapeHtml(referenceId)}</p>
    <ul>
      <li><strong>Intent:</strong> ${escapeHtml(lead.intent)}</li>
      <li><strong>Contact:</strong> ${escapeHtml(lead.fullName)}</li>
      <li><strong>Phone:</strong> +91${escapeHtml(lead.phone)}</li>
      <li><strong>Email:</strong> ${escapeHtml(lead.email)}</li>
      <li><strong>City:</strong> ${escapeHtml(lead.city)}</li>
      <li><strong>Outlets / Format:</strong> ${escapeHtml(lead.outletCount)} / ${escapeHtml(lead.format)}</li>
      ${lead.tableCount ? `<li><strong>Tables:</strong> ${escapeHtml(lead.tableCount)}</li>` : ""}
      ${lead.pilotReadiness ? `<li><strong>Readiness:</strong> ${escapeHtml(lead.pilotReadiness)}</li>` : ""}
      ${lead.painPoints && lead.painPoints.length > 0 ? `<li><strong>Pain Points:</strong> ${escapeHtml(lead.painPoints.join(", "))}</li>` : ""}
      ${lead.notes ? `<li><strong>Notes:</strong> ${escapeHtml(lead.notes)}</li>` : ""}
    </ul>
  `;

  // Optional webhook persistence runs alongside founder email
  let webhookSent = false;
  if (webhookUrl) {
    await sendOptionalWebhook({
      referenceId,
      lead,
      webhookUrl,
      webhookSecret,
    });
    webhookSent = true;
  }

  await sendResendEmail({
    apiKey: resendApiKey,
    from: fromEmail,
    to: toEmail,
    subject: founderSubject,
    html: founderHtml,
    text: founderText,
  });

  // Polite confirmation to applicant (honest review timeline, never claims instant activation)
  const applicantSubject =
    lead.intent === "PILOT_APPLICATION"
      ? `We received your Truptra Founding Pilot application (${referenceId})`
      : `We received your Truptra request (${referenceId})`;

  const applicantText = [
    `Hi ${lead.fullName},`,
    "",
    `Thanks for reaching out about ${lead.restaurantName}. Your reference ID is ${referenceId}.`,
    lead.intent === "PILOT_APPLICATION"
      ? "Our team reviews Founding Pilot applications personally within 1 business day (IST). This is an application receipt, not instant account activation."
      : "Our builders reply personally within 1 business day (IST) — no outsourced call centers or hard sales pitch.",
    "",
    "— Team Truptra",
  ].join("\n");

  await sendResendEmail({
    apiKey: resendApiKey,
    from: fromEmail,
    to: lead.email,
    subject: applicantSubject,
    html: `<p>${escapeHtml(`Hi ${lead.fullName},`)}</p><p>${escapeHtml(`Thanks for reaching out about ${lead.restaurantName}. Your reference ID is ${referenceId}.`)}</p><p>${escapeHtml(
      lead.intent === "PILOT_APPLICATION"
        ? "Our team reviews Founding Pilot applications personally within 1 business day (IST). This is an application receipt, not instant account activation."
        : "Our builders reply personally within 1 business day (IST) — no outsourced call centers or hard sales pitch.",
    )}</p><p>— Team Truptra</p>`,
    text: applicantText,
  });

  return { referenceId, emailSent: true, webhookSent };
}
