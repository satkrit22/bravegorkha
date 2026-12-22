import { Check } from "lucide-react";
import { employerCategories } from "@/lib/jobs";
import { EmployerForm } from "./forms/EmployerForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Employers() {
  return (
    <section id="employers" className="section-y bg-mist">
      <div className="container-x grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading title="Looking for Reliable Manpower in Cyprus?">
              Brave Gorkha Manpower Services Pvt. Ltd. welcomes enquiries from employers in Cyprus seeking Nepalese
              workers across hospitality, cleaning, agriculture and other occupational sectors.
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="mt-10 text-sm font-bold text-navy">Recruitment categories</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {employerCategories.map((c) => (
                <li key={c} className="flex items-center gap-3 text-[15px] font-semibold text-navy">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20">
                    <Check className="h-3.5 w-3.5 text-gold-700" aria-hidden />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <a href="#employer-form" className="btn btn-navy mt-10 !px-7 !py-3.5">
              Request Manpower
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-lift sm:p-9">
            <h3 className="text-xl font-extrabold">Employer enquiry</h3>
            <p className="mb-6 mt-1.5 text-sm text-ink/65">Tell us what you need and we will respond by email or phone.</p>
            <EmployerForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
