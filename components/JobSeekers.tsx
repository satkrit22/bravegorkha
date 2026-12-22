import { MessageCircle } from "lucide-react";
import { messages, whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const toTell = ["Your full name and phone number", "The job category you are interested in", "Your work experience and skills"];

export function JobSeekers() {
  return (
    <section id="apply" className="section-y relative overflow-hidden bg-forest text-white">
      <div className="dots absolute inset-0 opacity-30" aria-hidden />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading title="Your Next Opportunity Could Be in Cyprus." light>
              Are you looking for employment opportunities in Cyprus? Connect with Brave Gorkha Manpower Services Pvt.
              Ltd. and enquire about opportunities matching your experience and skills.
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={whatsappLink(messages.apply)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light mt-9 !px-8 !py-3.5"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> Apply Now
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm sm:p-9">
            <h3 className="text-lg font-extrabold !text-white">When you message us, tell us</h3>
            <ul className="mt-4 space-y-3">
              {toTell.map((t, i) => (
                <li key={t} className="flex items-center gap-3 text-white/90">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-forest">
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/75">
              An enquiry is not a confirmed vacancy. Employment, visas and departure are not guaranteed and depend on
              employer selection and legal requirements.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
