import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains how {site.name} (“we”, “us”) handles personal information collected through this website.
        It is a general template and should be reviewed by a qualified legal adviser before publication.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit in forms: name, date of birth, gender (optional), phone, email, address, work experience, skills and messages.</li>
        <li>Your CV and any documents you upload.</li>
        <li>Employer details you submit: company name, contact person, email, phone and manpower requirements.</li>
        <li>A hashed form of your IP address, used only to limit spam.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To review candidate suitability and respond to your enquiry.</li>
        <li>To share candidate information with prospective employers in Cyprus where relevant to an opportunity, and only for recruitment purposes.</li>
        <li>To protect the website from spam and abuse.</li>
      </ul>
      <h2>Storage and security</h2>
      <p>
        Submissions are delivered to our email inbox and may be stored in a secured database. CVs are kept in private
        storage that is not publicly accessible. We keep information only as long as needed for recruitment purposes.
      </p>
      <h2>Your choices</h2>
      <p>
        You may ask to access, correct or delete the information you submitted by contacting us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>{site.name}, {site.address}. Phone: {site.landline.display}.</p>
    </LegalPage>
  );
}
