import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="December 2026">
      <p>
        By using this website you agree to these terms. They are a general template and should be reviewed by a
        qualified legal adviser before publication.
      </p>
      <h2>Enquiries are not offers</h2>
      <p>
        Job categories shown on this website are for enquiry purposes. They are not confirmed vacancies, and no salary,
        employer or availability is promised. Submitting a form does not guarantee employment, a visa or departure.
        Outcomes depend on employer selection and on meeting all legal and documentary requirements.
      </p>
      <h2>Accurate information</h2>
      <p>You agree to provide accurate and complete information in any form you submit.</p>
      <h2>Acceptable use</h2>
      <p>You may not misuse the website, submit false or abusive content, or attempt to disrupt its operation.</p>
      <h2>Limitation of liability</h2>
      <p>
        We make reasonable efforts to keep the website accurate but provide it “as is”. To the extent permitted by law,
        we are not liable for losses arising from use of the website.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
