import { NextResponse } from "next/server";
import { enquirySchema, fieldErrors } from "@/lib/validation";
import { clientIp, isRateLimited, looksLikeBot, verifyTurnstile } from "@/lib/leads/spam";
import { putObject } from "@/lib/leads/storage";
import { acknowledge, notifyTeam } from "@/lib/leads/notify";
import { pushToCrm } from "@/lib/leads/crm";

export async function POST(req: Request) {
  const now = Date.now();
  const ip = clientIp(req);

  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      { ok: false, message: "Too many submissions from this connection. Try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "The form data couldn't be read." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Check the highlighted fields.", errors: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Silently accept bot submissions so they get no signal to adapt.
  if (looksLikeBot(data, now)) return NextResponse.json({ ok: true });
  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return NextResponse.json(
      { ok: false, message: "We couldn't verify this submission. Refresh the page and try again." },
      { status: 400 },
    );
  }

  const id = `${new Date(now).toISOString().slice(0, 10)}-${crypto.randomUUID().slice(0, 8)}`;
  const record = {
    id,
    type: data.formType === "employer" ? "employer_enquiry" : "contact_enquiry",
    receivedAt: new Date(now).toISOString(),
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    company: data.company,
    designation: data.designation,
    industry: data.industry,
    requirement: data.requirement,
    positions: data.positions,
    location: data.formType === "employer" ? data.location : undefined,
    message: data.message || undefined,
    source: req.headers.get("referer") ?? undefined,
  };

  const [stored, emailed, crm] = await Promise.allSettled([
    putObject(`enquiries/${id}.json`, JSON.stringify(record, null, 2), "application/json"),
    notifyTeam({
      subject: `New ${data.formType === "employer" ? "hiring requirement" : "enquiry"}: ${data.company} (${data.requirement})`,
      heading: data.formType === "employer" ? "New hiring requirement" : "New website enquiry",
      replyTo: data.email,
      rows: [
        ["Reference", id],
        ["Name", data.fullName],
        ["Company", data.company],
        ["Designation", data.designation],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Industry", data.industry],
        ["Requirement", data.requirement],
        ["Positions", data.positions],
        ["Location", record.location],
        ["Message", record.message],
      ],
    }),
    pushToCrm(record),
  ]);

  const delivered = [stored, emailed, crm].some((r) => r.status === "fulfilled" && r.value);
  if (!delivered) {
    console.error("[enquiry] no delivery channel succeeded", { id, stored, emailed, crm });
    return NextResponse.json(
      {
        ok: false,
        message:
          "Your enquiry couldn't be sent right now. Try again in a few minutes, or contact us using the details on this page.",
      },
      { status: 503 },
    );
  }

  await acknowledge(data.email, data.fullName, "enquiry").catch(() => false);
  return NextResponse.json({ ok: true, reference: id });
}
