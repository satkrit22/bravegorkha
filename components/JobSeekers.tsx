import { ApplyForm } from "./forms/ApplyForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function JobSeekers() {
  return (
    <section id="apply" className="section-y bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading title="Your Next Opportunity Could Be in Cyprus.">
              Are you looking for employment opportunities in Cyprus? Connect with Brave Gorkha Manpower Services Pvt.
              Ltd. and enquire about opportunities matching your experience and skills.
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#apply-form" className="btn btn-gold mt-9 !px-8 !py-3.5">
              Apply Now
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/60">
              Have your CV ready as a PDF, DOC or DOCX file. We never ask candidates to pay to submit this form.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-navy/10 bg-mist p-6 sm:p-9">
            <h3 className="text-xl font-extrabold">Application form</h3>
            <p className="mb-6 mt-1.5 text-sm text-ink/65">Fields marked * are required.</p>
            <ApplyForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
