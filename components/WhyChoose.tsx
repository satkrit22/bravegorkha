import { Briefcase, Handshake, HeartHandshake, LifeBuoy, MapPinned, Scale } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Team } from "./Team";

const features = [
  {
    icon: MapPinned,
    title: "Cyprus-Focused Recruitment",
    text: "Dedicated recruitment services focused on employment opportunities in Cyprus.",
  },
  {
    icon: Briefcase,
    title: "Multiple Job Categories",
    text: "Recruitment opportunities across hospitality, cleaning, agriculture and domestic services.",
  },
  {
    icon: LifeBuoy,
    title: "Candidate Support",
    text: "Guidance throughout the recruitment enquiry and application process.",
  },
  {
    icon: Handshake,
    title: "Employer Connections",
    text: "Connecting Nepalese candidates with employers seeking suitable manpower.",
  },
  {
    icon: Scale,
    title: "Professional Approach",
    text: "A commitment to responsible, transparent and professional recruitment practices.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Assistance",
    text: "Helping candidates understand the recruitment process and available opportunities.",
  },
];

export function WhyChoose() {
  return (
    <section id="services" className="section-y bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Why Choose Brave Gorkha?" />
        </Reveal>
        <ul className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.07}>
                <div className="border-t-2 border-bark pt-6 transition hover:border-leaf">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-bark text-leaf-300">
                    <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-ink/70">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Team />
      </div>
    </section>
  );
}
