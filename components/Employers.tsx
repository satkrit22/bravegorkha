import { Check } from "lucide-react";
import { employerCategories } from "@/lib/jobs";
import { messages } from "@/lib/site";
import { ContactActions } from "./ContactActions";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Employers() {
  return (
    <section id="employers" className="section-y bg-sand">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading title="Looking for Reliable Manpower in Cyprus?">
              Brave Gorkha Manpower Services Pvt. Ltd. welcomes enquiries from employers in Cyprus seeking Nepalese
              workers across hospitality, cleaning, agriculture and other occupational sectors.
            </SectionHeading>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <h3 className="text-sm font-bold text-bark">Recruitment categories</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {employerCategories.map((c) => (
              <li key={c} className="flex items-center gap-3 text-[15px] font-semibold text-bark">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf/15">
                  <Check className="h-3.5 w-3.5 text-leaf-700" aria-hidden />
                </span>
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-9 rounded-2xl bg-bark p-7 text-white">
            <h3 className="text-xl font-extrabold !text-white">Request Manpower</h3>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-white/75">
              Tell us your company, the job category, how many workers you need and any requirements. Our team will
              reply by phone, WhatsApp or email.
            </p>
            <ContactActions
              tone="light"
              whatsappText={messages.employer}
              emailSubject="Manpower request from a Cyprus employer"
              emailBody={messages.employer}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
