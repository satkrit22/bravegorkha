const env = (k: string) => process.env[k]?.trim() || "";

export const mailConfigured = () => Boolean(env("RESEND_API_KEY") && env("MAIL_FROM"));
export const supabaseConfigured = () => Boolean(env("SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY"));
export const anyDeliveryConfigured = () => mailConfigured() || supabaseConfigured();

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderRows(rows: Record<string, string | number | undefined>) {
  return Object.entries(rows)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#5b6b7c;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 12px;color:#10243A">${esc(String(v)).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
}

type MailInput = {
  subject: string;
  title: string;
  rows: Record<string, string | number | undefined>;
  replyTo?: string;
  attachment?: { filename: string; content: Buffer };
  extraHtml?: string;
};

export async function sendMail(input: MailInput) {
  if (!mailConfigured()) return { sent: false as const, reason: "mail_not_configured" };
  const html = `<div style="font-family:Arial,sans-serif;max-width:640px">
    <h2 style="color:#10243A;border-bottom:3px solid #C6A15B;padding-bottom:8px">${esc(input.title)}</h2>
    <table style="border-collapse:collapse;font-size:14px">${renderRows(input.rows)}</table>
    ${input.extraHtml ?? ""}
    <p style="color:#8896a5;font-size:12px;margin-top:24px">Sent from the Brave Gorkha website enquiry system.</p></div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env("MAIL_FROM"),
      to: [env("MAIL_TO") || "bravegorkhamanpower@gmail.com"],
      reply_to: input.replyTo,
      subject: input.subject,
      html,
      attachments: input.attachment
        ? [{ filename: input.attachment.filename, content: input.attachment.content.toString("base64") }]
        : undefined,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return { sent: false as const, reason: "mail_failed" };
  }
  return { sent: true as const };
}

export async function saveSubmission(kind: string, payload: unknown, cvPath?: string, ipHash?: string) {
  if (!supabaseConfigured()) return { saved: false as const };
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/submissions`, {
    method: "POST",
    headers: {
      apikey: env("SUPABASE_SERVICE_ROLE_KEY"),
      Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`,
      "content-type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ kind, payload, cv_path: cvPath ?? null, ip_hash: ipHash ?? null }),
  });
  if (!res.ok) {
    console.error("Supabase insert error", res.status, await res.text().catch(() => ""));
    return { saved: false as const };
  }
  return { saved: true as const };
}

export async function uploadCv(path: string, file: Buffer, contentType: string) {
  if (!supabaseConfigured()) return { uploaded: false as const };
  const bucket = env("SUPABASE_CV_BUCKET") || "cvs";
  const res = await fetch(`${env("SUPABASE_URL")}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: {
      apikey: env("SUPABASE_SERVICE_ROLE_KEY"),
      Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`,
      "content-type": contentType,
      "x-upsert": "false",
    },
    body: new Uint8Array(file),
  });
  if (!res.ok) {
    console.error("Supabase upload error", res.status, await res.text().catch(() => ""));
    return { uploaded: false as const };
  }
  return { uploaded: true as const };
}

export async function signedCvUrl(path: string, seconds = 60 * 60 * 24 * 7) {
  if (!supabaseConfigured()) return null;
  const bucket = env("SUPABASE_CV_BUCKET") || "cvs";
  const res = await fetch(`${env("SUPABASE_URL")}/storage/v1/object/sign/${bucket}/${path}`, {
    method: "POST",
    headers: {
      apikey: env("SUPABASE_SERVICE_ROLE_KEY"),
      Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ expiresIn: seconds }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { signedURL?: string };
  return data.signedURL ? `${env("SUPABASE_URL")}/storage/v1${data.signedURL}` : null;
}
