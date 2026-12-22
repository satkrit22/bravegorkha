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
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={whatsappLink(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn !bg-[#1FA855] !px-6 !py-3.5 text-white hover:!bg-[#178a45]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp us
      </a>
      <a
        href={`tel:${site.mobiles[0].tel}`}
        className={`btn !px-6 !py-3.5 ${tone === "dark" ? "btn-bark" : "btn-light"}`}
      >
        <Phone className="h-5 w-5" aria-hidden /> Call {site.mobiles[0].display}
      </a>
      <a
        href={mailLink(emailSubject, emailBody)}
        className={`btn !px-6 !py-3.5 ${tone === "dark" ? "border border-bark/30 text-bark hover:border-leaf hover:text-leaf-700" : "btn-ghost-light"}`}
      >
        <Mail className="h-5 w-5" aria-hidden /> Email us
      </a>
    </div>
  );
}
