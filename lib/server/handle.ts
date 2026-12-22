import { NextResponse } from "next/server";
import { clientIp, hashIp, looksLikeBot, rateLimit, verifyTurnstile } from "./guard";
import { anyDeliveryConfigured } from "./delivery";

export const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

/** Shared pre-checks for every form endpoint. Returns a Response when the request must stop. */
export async function preflight(
  req: Request,
  guard: { website?: string; startedAt?: number; turnstileToken?: string } | null,
  scope: string,
  limit = 5,
) {
  const ip = clientIp(req);
  if (!anyDeliveryConfigured()) {
    return {
      stop: json(
        {
          ok: false,
          code: "not_configured",
          message:
            "Online submission is not switched on yet. Please contact us by phone, WhatsApp or email instead.",
        },
        503,
      ),
    };
  }
  const rl = rateLimit(`${scope}:${ip}`, limit);
  if (!rl.ok) {
    return {
      stop: json(
        { ok: false, code: "rate_limited", message: "Too many submissions. Please wait a few minutes and try again." },
        429,
      ),
    };
  }
  if (guard) {
    if (looksLikeBot(guard.website, guard.startedAt)) {
      // Pretend success so bots learn nothing.
      return { stop: json({ ok: true, message: "Thank you. We have received your submission." }) };
    }
    if (!(await verifyTurnstile(guard.turnstileToken, ip))) {
      return {
        stop: json(
          { ok: false, code: "captcha", message: "Spam check failed. Reload the page and try again." },
          400,
        ),
      };
    }
  }
  return { ip, ipHash: hashIp(ip) };
}
