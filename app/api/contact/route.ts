import { contactSchema, flattenErrors } from "@/lib/validation";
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

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, message: "Please correct the highlighted fields.", errors: flattenErrors(parsed.error) }, 422);
  }
  const d = parsed.data;

  const pre = await preflight(req, d, "contact");
  if ("stop" in pre) return pre.stop;

  const kind = d.category ? "job_enquiry" : "contact";
  const rows = {
    Name: d.name,
    Email: d.email,
    Phone: d.phone,
    "Job category": d.category,
    Subject: d.subject,
    Message: d.message,
  };

  const [mail, db] = await Promise.all([
    sendMail({
      subject: `[Brave Gorkha] ${d.category ? "Job enquiry" : "Contact"}: ${d.subject}`,
      title: d.category ? `Job enquiry: ${d.category}` : "New contact enquiry",
      rows,
      replyTo: d.email,
    }),
    saveSubmission(kind, rows, undefined, pre.ipHash),
  ]);

  if (!mail.sent && !db.saved) {
    return json({ ok: false, message: "We could not send your message. Please try again or contact us directly." }, 502);
  }
  return json({ ok: true, message: "Thank you. Your message has been sent and our team will reply soon." });
}
