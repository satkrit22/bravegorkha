import { Mail, MessageCircle, Phone } from "lucide-react";
import { mailLink, messages, site, whatsappLink } from "@/lib/site";

/** Reusable contact buttons: WhatsApp, call and email. No forms anywhere on the site. */
export function ContactActions({
  whatsappText = messages.general,
  emailSubject = "Enquiry about Cyprus opportunities",
  emailBody = messages.general,
  tone = "dark",
}: {
  whatsappText?: string;
  emailSubject?: string;
  emailBody?: string;
  tone?: "dark" | "light";
}) {
  const base = "btn !px-4 !py-3.5 w-full";
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <a
        href={whatsappLink(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} !bg-[#1FA855] text-white hover:!bg-[#178a45]`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
      </a>
      <a
        href={`tel:${site.mobiles[0].tel}`}
        className={`${base} ${tone === "dark" ? "btn-bark" : "btn-light"}`}
        aria-label={`Call ${site.mobiles[0].display}`}
      >
        <Phone className="h-5 w-5" aria-hidden /> Call us
      </a>
      <a
        href={mailLink(emailSubject, emailBody)}
        className={`${base} ${
          tone === "dark" ? "border border-bark/30 text-bark hover:border-leaf hover:text-leaf-700" : "btn-ghost-light"
        }`}
      >
        <Mail className="h-5 w-5" aria-hidden /> Email us
      </a>
    </div>
  );
}
