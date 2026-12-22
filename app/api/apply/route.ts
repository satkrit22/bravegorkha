import { randomUUID } from "node:crypto";
import { applySchema, CV_EXTENSIONS, CV_MAX_BYTES, CV_TYPES, flattenErrors } from "@/lib/validation";
import { saveSubmission, sendMail, signedCvUrl, supabaseConfigured, uploadCv } from "@/lib/server/delivery";
import { json, preflight } from "@/lib/server/handle";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  const raw: Record<string, string> = {};
  form.forEach((v, k) => {
    if (typeof v === "string") raw[k] = v;
  });

  const parsed = applySchema.safeParse(raw);
  const errors = parsed.success ? {} : flattenErrors(parsed.error);

  // CV validation
  const cv = form.get("cv");
  let cvFile: File | null = null;
  if (cv instanceof File && cv.size > 0) {
    const ext = cv.name.split(".").pop()?.toLowerCase() ?? "";
    if (cv.size > CV_MAX_BYTES) errors.cv = "CV must be 5 MB or smaller";
    else if (!CV_EXTENSIONS.includes(ext) || (cv.type && !CV_TYPES[cv.type] && cv.type !== "application/octet-stream"))
      errors.cv = "Upload a PDF, DOC or DOCX file";
    else cvFile = cv;
  } else {
    errors.cv = "Please upload your CV";
  }

  if (!parsed.success || Object.keys(errors).length) {
    return json({ ok: false, message: "Please correct the highlighted fields.", errors }, 422);
  }
  const d = parsed.data;

  const pre = await preflight(req, d, "apply", 4);
  if ("stop" in pre) return pre.stop;

  const buffer = Buffer.from(await cvFile!.arrayBuffer());
  const ext = cvFile!.name.split(".").pop()!.toLowerCase();
  const safeName = d.fullName.replace(/[^a-z0-9]+/gi, "-").toLowerCase().slice(0, 40) || "applicant";
  const storagePath = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}-${safeName}.${ext}`;
  const contentType =
    ext === "pdf" ? "application/pdf" : ext === "doc" ? "application/msword" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  let storedPath: string | undefined;
  let cvLink: string | null = null;
  if (supabaseConfigured()) {
    const up = await uploadCv(storagePath, buffer, contentType);
    if (up.uploaded) {
      storedPath = storagePath;
      cvLink = await signedCvUrl(storagePath);
    }
  }

  const rows = {
    "Full name": d.fullName,
    "Date of birth": d.dob,
    Gender: d.gender,
    Phone: d.phone,
    Email: d.email,
    Address: d.address,
    "Preferred category": d.category,
    "Work experience": d.experience,
    "Relevant skills": d.skills,
    Message: d.message,
    "Privacy consent": "Accepted",
  };

  const [mail, db] = await Promise.all([
    sendMail({
      subject: `[Brave Gorkha] Job application: ${d.fullName} (${d.category})`,
      title: "New job application",
      rows,
      replyTo: d.email,
      // Attach the CV directly when it could not be stored; otherwise link to the private copy.
      attachment: storedPath ? undefined : { filename: `CV-${safeName}.${ext}`, content: buffer },
      extraHtml: cvLink
        ? `<p style="margin-top:16px"><a href="${cvLink}" style="color:#174A78;font-weight:bold">Download CV</a> <span style="color:#8896a5;font-size:12px">(link valid for 7 days)</span></p>`
        : undefined,
    }),
    saveSubmission("application", rows, storedPath, pre.ipHash),
  ]);

  if (!mail.sent && !db.saved) {
    return json({ ok: false, message: "We could not send your application. Please try again or contact us directly." }, 502);
  }
  return json({
    ok: true,
    message: "Thank you. Your application has been received. Submitting it does not guarantee employment; our team will review it and contact you if there is a suitable opportunity.",
  });
}
