import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains how {site.name} (“we”, “us”) handles personal information in connection with this website.
        It is a general template and should be reviewed by a qualified legal adviser before publication.
      </p>
      <h2>This website has no forms</h2>
      <p>
        The website does not collect information through forms and does not accept file uploads. We only receive
        personal information when you choose to contact us by phone, WhatsApp or email.
      </p>
      <h2>Information you send us</h2>
      <ul>
        <li>Details you share when you contact us, such as your name, phone number, email address, job category of interest and work experience.</li>
        <li>For employers: company name, contact person and manpower requirements.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and to assess suitability for employment opportunities in Cyprus.</li>
        <li>To share candidate information with prospective employers where relevant to an opportunity, and only for recruitment purposes.</li>
      </ul>
      <h2>Third-party services</h2>
      <p>
        WhatsApp (operated by Meta) and your email provider handle messages you send them under their own privacy
        policies. The contact section embeds a Google Map, which may set cookies or collect usage data when it loads.
      </p>
      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct or delete the information you have sent us by contacting{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {site.name}, {site.address}. Phone: {site.landline.display}.
      </p>
    </LegalPage>
  );
}
