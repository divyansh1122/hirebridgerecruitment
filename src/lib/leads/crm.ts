import "server-only";

/**
 * CRM hand-off. Posts each lead as JSON to CRM_WEBHOOK_URL, which can be:
 *  - a Zoho Flow / Zoho CRM webhook
 *  - a HubSpot workflow webhook or a Zapier / Make scenario
 *  - your own recruitment software endpoint
 * An optional shared secret is sent in the X-Webhook-Secret header.
 */
export const crmConfigured = Boolean(process.env.CRM_WEBHOOK_URL);

export async function pushToCrm(payload: Record<string, unknown>) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_WEBHOOK_SECRET
          ? { "X-Webhook-Secret": process.env.CRM_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) console.error("[crm] webhook failed", res.status);
    return res.ok;
  } catch (err) {
    console.error("[crm] webhook error", err);
    return false;
  }
}
