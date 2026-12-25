import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { title: "Explore Opportunities", text: "Explore available occupational categories and recruitment opportunities." },
  { title: "Submit Your Application", text: "Send your personal and professional details to our team by WhatsApp, phone or email." },
  { title: "Candidate Review", text: "Candidate information and suitability are reviewed for relevant opportunities." },
  { title: "Interview & Selection", text: "Shortlisted candidates may proceed through employer interviews and selection." },
  {
    title: "Documentation & Processing",
    text: "Selected candidates receive guidance on the applicable documentation and legal recruitment procedures.",
  },
  {
    title: "Departure Preparation",
    text: "Candidates receive relevant information and guidance before departure, subject to completion of the required formalities.",
  },
];

export function Process() {
  return (
    <section id="process" className="section-y relative overflow-hidden bg-bark text-white">
      <div className="dots absolute inset-0 opacity-30" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading title="Your Journey to Employment in Cyprus" light />
        </Reveal>

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          <div aria-hidden className="absolute left-0 right-0 top-[1.65rem] hidden h-px bg-gradient-to-r from-leaf-300/0 via-leaf-300/60 to-leaf-300/0 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.07}>
                <span className="relative z-10 flex h-[3.3rem] w-[3.3rem] items-center justify-center rounded-full border border-leaf-300 bg-bark text-lg font-extrabold text-leaf-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-[1.05rem] font-extrabold leading-snug !text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <p className="mt-14 max-w-3xl border-l-2 border-leaf-300 pl-5 text-sm leading-relaxed text-white/70">
            These steps describe our general process. Employment, visa approval and departure are not guaranteed.
            Outcomes depend on employer selection and on completing all legal requirements.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
