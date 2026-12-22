import { employerSchema, flattenErrors } from "@/lib/validation";
import { saveSubmission, sendMail } from "@/lib/server/delivery";
import { json, preflight } from "@/lib/server/handle";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  const parsed = employerSchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, message: "Please correct the highlighted fields.", errors: flattenErrors(parsed.error) }, 422);
  }
  const d = parsed.data;

  const pre = await preflight(req, d, "employer");
  if ("stop" in pre) return pre.stop;

  const rows = {
    Company: d.companyName,
    "Contact person": d.contactPerson,
    Email: d.email,
    Phone: d.phone,
    "Required category": d.category,
    "Workers required": d.workers,
    "Additional requirements": d.requirements,
  };

  const [mail, db] = await Promise.all([
    sendMail({
      subject: `[Brave Gorkha] Employer request: ${d.companyName} (${d.category})`,
      title: "New employer manpower request",
      rows,
      replyTo: d.email,
    }),
    saveSubmission("employer", rows, undefined, pre.ipHash),
  ]);

  if (!mail.sent && !db.saved) {
    return json({ ok: false, message: "We could not send your request. Please try again or contact us directly." }, 502);
  }
  return json({ ok: true, message: "Thank you. We have received your manpower request and will be in touch." });
}
