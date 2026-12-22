import { createHash } from "node:crypto";

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

/**
 * Simple in-memory rate limiter. It works per server instance, which is fine for a
 * single Node server. On serverless hosting (Vercel) each instance has its own memory,
 * so use Cloudflare Turnstile (below) or an external store such as Upstash for stricter limits.
 */
export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true };
  }
  b.count += 1;
  if (b.count > limit) return { ok: false, retryAfter: Math.ceil((b.reset - now) / 1000) };
  return { ok: true };
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export const hashIp = (ip: string) => createHash("sha256").update(ip).digest("hex").slice(0, 32);

export const turnstileEnabled = () => Boolean(process.env.TURNSTILE_SECRET_KEY);

export async function verifyTurnstile(token: string | undefined, ip: string) {
  if (!turnstileEnabled()) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

/** Returns true when the request looks like a bot (filled honeypot, or submitted too fast). */
export function looksLikeBot(website?: string, startedAt?: number) {
  if (website) return true;
  if (startedAt && Date.now() - startedAt < 2500) return true;
  return false;
}
