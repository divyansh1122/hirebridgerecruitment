import "server-only";
import { AwsClient } from "aws4fetch";
import { escapeHtml } from "@/lib/utils";
import { signedFetch } from "./aws";

/**
 * Email notifications. Uses Amazon SES when SES_REGION is set, otherwise
 * Resend's HTTP API. Neither needs an SDK.
 */

type Attachment = { filename: string; content: string /* base64 */ };

const ses = (() => {
  const region = process.env.SES_REGION;
  const accessKeyId = process.env.SES_ACCESS_KEY_ID ?? process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.SES_SECRET_ACCESS_KEY ?? process.env.S3_SECRET_ACCESS_KEY;
  if (!region || !accessKeyId || !secretAccessKey) return null;
  return {
    url: `https://email.${region}.amazonaws.com/v2/email/outbound-emails`,
    client: new AwsClient({ accessKeyId, secretAccessKey, region, service: "ses" }),
  };
})();

export const emailConfigured = Boolean(
  (ses || process.env.RESEND_API_KEY) && process.env.LEAD_NOTIFICATION_EMAIL,
);

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s: string) => s.replace(/.{1,76}/g, "$&\r\n");
const encodeHeader = (s: string) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${b64(s)}?=`);

/** Build a multipart MIME message so attachments work with SES. */
function mime(opts: { from: string; to: string[]; subject: string; html: string; text: string; replyTo?: string; attachments?: Attachment[] }) {
  const mixed = `mixed_${crypto.randomUUID()}`;
  const alt = `alt_${crypto.randomUUID()}`;
  const lines = [
    `From: ${opts.from}`,
    `To: ${opts.to.join(", ")}`,
    ...(opts.replyTo ? [`Reply-To: ${opts.replyTo}`] : []),
    `Subject: ${encodeHeader(opts.subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${mixed}"`,
    "",
    `--${mixed}`,
    `Content-Type: multipart/alternative; boundary="${alt}"`,
    "",
    `--${alt}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap(b64(opts.text)),
    `--${alt}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap(b64(opts.html)),
    `--${alt}--`,
  ];
  for (const a of opts.attachments ?? []) {
    const name = a.filename.replace(/[^\w.-]/g, "_");
    lines.push(
      `--${mixed}`,
      `Content-Type: application/octet-stream; name="${name}"`,
      `Content-Disposition: attachment; filename="${name}"`,
      "Content-Transfer-Encoding: base64",
      "",
      wrap(a.content),
    );
  }
  lines.push(`--${mixed}--`, "");
  return lines.join("\r\n");
}

async function sendEmail(opts: {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: Attachment[];
}) {
  const from = process.env.LEAD_FROM_EMAIL || "HireBridge360 Website <onboarding@resend.dev>";
  if (ses) {
    const res = await signedFetch(ses.client, ses.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        FromEmailAddress: from,
        Destination: { ToAddresses: opts.to },
        ...(opts.replyTo ? { ReplyToAddresses: [opts.replyTo] } : {}),
        Content: { Raw: { Data: b64(mime({ ...opts, from })) } },
      }),
    });
    if (!res.ok) console.error("[notify] SES failed", res.status, await res.text().catch(() => ""));
    return res.ok;
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      ...(opts.attachments?.length ? { attachments: opts.attachments } : {}),
    }),
  });
  if (!res.ok) {
    console.error("[notify] email failed", res.status, await res.text().catch(() => ""));
    return false;
  }
  return true;
}

function table(rows: [string, string | undefined][]) {
  const filled = rows.filter(([, v]) => v && v.trim().length > 0) as [string, string][];
  const html = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;color:#303846">${filled
    .map(
      ([k, v]) =>
        `<tr><td style="border-bottom:1px solid #e4e8f0;color:#667085;vertical-align:top;white-space:nowrap">${escapeHtml(
          k,
        )}</td><td style="border-bottom:1px solid #e4e8f0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>`;
  const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { html, text };
}

/** Internal notification to the HireBridge360 team. */
export async function notifyTeam(opts: {
  subject: string;
  heading: string;
  rows: [string, string | undefined][];
  replyTo?: string;
  attachments?: Attachment[];
}) {
  const to = (process.env.LEAD_NOTIFICATION_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!to.length) return false;
  const { html, text } = table(opts.rows);
  return sendEmail({
    to,
    subject: opts.subject,
    replyTo: opts.replyTo,
    attachments: opts.attachments,
    html: `<div style="font-family:Arial,sans-serif"><h2 style="color:#101D35;font-size:18px">${escapeHtml(
      opts.heading,
    )}</h2>${html}<p style="color:#667085;font-size:12px;margin-top:24px">Sent from the hirebridge360.com website.</p></div>`,
    text: `${opts.heading}\n\n${text}`,
  });
}

/** Optional acknowledgement to the person who submitted the form. */
export async function acknowledge(to: string, name: string, kind: "enquiry" | "candidate") {
  if (process.env.SEND_ACKNOWLEDGEMENT !== "true") return false;
  const first = escapeHtml(name.split(" ")[0] ?? name);
  const body =
    kind === "enquiry"
      ? "Thank you for sharing your hiring requirement with HireBridge360. A member of our team will review it and get in touch to understand your needs in more detail."
      : "Thank you for registering your profile with HireBridge360. Our recruiters will review your details and contact you when a relevant opportunity matches your experience and preferences.";
  return sendEmail({
    to: [to],
    subject:
      kind === "enquiry" ? "We've received your hiring requirement" : "Your HireBridge360 profile is registered",
    html: `<div style="font-family:Arial,sans-serif;color:#303846;font-size:15px;line-height:1.6"><p>Hi ${first},</p><p>${body}</p><p>Regards,<br/>Team HireBridge360</p></div>`,
    text: `Hi ${first},\n\n${body}\n\nRegards,\nTeam HireBridge360`,
  });
}
