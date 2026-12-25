import { faqs } from "@/lib/faq";
import { messages, site, whatsappLink } from "@/lib/site";
import { FaqList } from "./FaqList";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id="faq" className="section-y bg-sand">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading title="Frequently asked questions">
              Quick answers for job seekers and employers. Cannot find yours? Ask our team directly.
            </SectionHeading>
            <a
              href={whatsappLink(messages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-bark mt-8"
            >
              Ask on WhatsApp
            </a>
            <p className="mt-4 text-sm text-ink/60">
              Or call{" "}
              <a className="font-semibold text-forest underline" href={`tel:${site.mobiles[0].tel}`}>
                {site.mobiles[0].display}
              </a>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <FaqList items={faqs} />
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
