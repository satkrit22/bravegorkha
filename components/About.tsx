import { Check, Compass, Target } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const values = ["Integrity", "Professionalism", "Transparency", "Responsibility", "Commitment"];

export function About() {
  return (
    <section id="about" className="section-y bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading title="Building Careers. Connecting Opportunities." />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.75] text-ink/80 sm:text-[1.05rem]">
              <p>
                Brave Gorkha Manpower Services Pvt. Ltd. is a Kathmandu-based manpower recruitment company focused on
                connecting Nepalese job seekers with employment opportunities in Cyprus.
              </p>
              <p>
                We aim to simplify the recruitment journey by connecting employers with suitable candidates across
                different occupational fields. Our focus is on professionalism, responsible recruitment and building
                meaningful employment connections.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <h3 className="mt-10 text-sm font-bold text-bark">Our values</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {values.map((v) => (
                <li
                  key={v}
                  className="inline-flex items-center gap-2 rounded-full border border-bark/15 bg-sand px-4 py-2 text-sm font-semibold text-bark"
                >
                  <Check className="h-4 w-4 text-leaf-700" aria-hidden /> {v}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="grid gap-5 self-start">
          <Reveal delay={0.1}>
            <article className="relative overflow-hidden rounded-2xl bg-bark p-8 text-white">
              <div className="dots absolute inset-0 opacity-40" aria-hidden />
              <Target className="relative h-8 w-8 text-leaf-300" strokeWidth={1.5} aria-hidden />
              <h3 className="relative mt-5 text-xl font-extrabold !text-white">Our Mission</h3>
              <p className="relative mt-3 leading-relaxed text-white/80">
                To connect capable Nepalese workers with suitable employment opportunities in Cyprus through
                professional and responsible recruitment practices.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.18}>
            <article className="rounded-2xl border border-bark/10 bg-sand p-8">
              <Compass className="h-8 w-8 text-forest" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-5 text-xl font-extrabold">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-ink/75">
                To become a trusted recruitment partner connecting Nepalese talent with employment opportunities in
                Cyprus.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.26}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bark/10 bg-bark/10">
              {[
                ["Based in", "Kathmandu, Nepal"],
                ["Recruits for", "Cyprus only"],
                ["Sectors", "Hospitality, cleaning, agriculture, domestic"],
                ["Contact", "Phone, WhatsApp and email"],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-5">
                  <dt className="text-xs font-semibold text-ink/55">{k}</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug text-bark">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
