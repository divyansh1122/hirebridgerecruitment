import { NextResponse } from "next/server";
import { candidateSchema, fieldErrors } from "@/lib/validation";
import { clientIp, isRateLimited, looksLikeBot, verifyTurnstile } from "@/lib/leads/spam";
import { putObject } from "@/lib/leads/storage";
import { inspectResume } from "@/lib/leads/resume";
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

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The form couldn't be read. Check your resume is 4 MB or smaller." },
      { status: 400 },
    );
  }

  const fields = Object.fromEntries(
    [...form.entries()].filter(([, v]) => typeof v === "string"),
  ) as Record<string, string>;
  const parsed = candidateSchema.safeParse(fields);
  const resume = form.get("resume");

  const errors = parsed.success ? {} : fieldErrors(parsed.error);
  let resumeInfo: Awaited<ReturnType<typeof inspectResume>> | null = null;
  if (!(resume instanceof File)) {
    errors.resume = "Upload your resume as a PDF or Word file";
  } else {
    resumeInfo = await inspectResume(resume);
    if ("error" in resumeInfo && resumeInfo.error) errors.resume = resumeInfo.error;
  }
  if (!parsed.success || Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Check the highlighted fields.", errors }, { status: 422 });
  }
  const data = parsed.data;

  if (looksLikeBot(data, now)) return NextResponse.json({ ok: true });
  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return NextResponse.json(
      { ok: false, message: "We couldn't verify this submission. Refresh the page and try again." },
      { status: 400 },
    );
  }

  const file = resumeInfo as { bytes: Uint8Array; ext: string; type: string };
  const id = `${new Date(now).toISOString().slice(0, 10)}-${crypto.randomUUID().slice(0, 8)}`;
  const safeName = data.fullName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 40) || "candidate";
  const resumeKey = `candidates/${id}/${safeName}-resume.${file.ext}`;

  const record = {
    id,
    type: "candidate_registration",
    receivedAt: new Date(now).toISOString(),
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    currentLocation: data.currentLocation,
    experience: data.experience,
    designation: data.designation,
    domain: data.domain,
    preferredLocation: data.preferredLocation,
    jobRef: data.jobRef || undefined,
    consent: { given: true, at: new Date(now).toISOString() },
    resumeKey,
  };

  // Resume first: a registration without its resume is not useful.
  let storedResume: string | null = null;
  try {
    storedResume = await putObject(resumeKey, file.bytes, file.type);
  } catch (err) {
    console.error("[candidate] resume storage failed", err);
  }

  const attachResume = !storedResume || process.env.ATTACH_RESUME_TO_EMAIL !== "false";
  const [storedRecord, emailed, crm] = await Promise.allSettled([
    putObject(`candidates/${id}/profile.json`, JSON.stringify(record, null, 2), "application/json"),
    notifyTeam({
      subject: `New candidate registration: ${data.fullName} (${data.designation})`,
      heading: "New candidate registration",
      replyTo: data.email,
      rows: [
        ["Reference", id],
        ["Name", data.fullName],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Current location", data.currentLocation],
        ["Experience", data.experience],
        ["Designation", data.designation],
        ["Functional domain", data.domain],
        ["Preferred location", data.preferredLocation],
        ["Applied for", record.jobRef],
        ["Resume", storedResume ? `Stored privately at ${storedResume}` : "Attached to this email"],
      ],
      attachments: attachResume
        ? [{ filename: `${safeName}-resume.${file.ext}`, content: Buffer.from(file.bytes).toString("base64") }]
        : undefined,
    }),
    pushToCrm({ ...record, resumeStored: Boolean(storedResume) }),
  ]);

  const delivered =
    Boolean(storedResume) ||
    [storedRecord, emailed].some((r) => r.status === "fulfilled" && r.value);
  if (!delivered) {
    console.error("[candidate] no delivery channel succeeded", { id, storedRecord, emailed, crm });
    return NextResponse.json(
      { ok: false, message: "Your profile couldn't be registered right now. Try again in a few minutes." },
      { status: 503 },
    );
  }

  await acknowledge(data.email, data.fullName, "candidate").catch(() => false);
  return NextResponse.json({ ok: true, reference: id });
}
