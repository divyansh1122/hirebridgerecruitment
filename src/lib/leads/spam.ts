import "server-only";

/**
 * Layered spam protection for public forms:
 *  1. Honeypot field that real users never see or fill
 *  2. Minimum fill time (bots submit instantly)
 *  3. Per-IP rate limiting (best effort, per server instance)
 *  4. Cloudflare Turnstile verification when TURNSTILE_SECRET_KEY is set
 */

const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

export function isRateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > MAX_PER_WINDOW;
}

/** Returns true when the submission looks automated. */
export function looksLikeBot(fields: { website?: string; startedAt?: number }, now: number) {
  if (fields.website && fields.website.length > 0) return true;
  if (fields.startedAt && now - fields.startedAt < MIN_FILL_MS) return true;
  return false;
}

export async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}
