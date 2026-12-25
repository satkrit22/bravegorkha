import { Mail, MapPin, Navigation, Phone, Smartphone } from "lucide-react";
import { site } from "@/lib/site";
import { ContactActions } from "./ContactActions";
import { CopyButton } from "./CopyButton";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.487676161444!2d85.3159908!3d27.7331004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19001fc1c297%3A0x1ce2f760a42a72d8!2sBrave%20Gorkha%20Manpower%20Services%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1797911990301!5m2!1sen!2snp";
const MAP_SEARCH = "https://www.google.com/maps/search/?api=1&query=Brave+Gorkha+Manpower+Services+Pvt.+Ltd.";
const MAP_DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Brave+Gorkha+Manpower+Services+Pvt.+Ltd.";

function Row({
  icon,
  label,
  children,
  copy,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  copy?: { value: string; label: string }[];
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-bark/10 bg-white p-4 transition hover:border-leaf/50 hover:shadow-lift">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bark text-leaf-300">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-ink/60">{label}</p>
        {children}
      </div>
      {copy && (
        <div className="flex flex-col gap-1.5">
          {copy.map((c) => (
            <CopyButton key={c.value} value={c.value} label={c.label} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Contact() {
  const link = "block font-semibold text-bark transition hover:text-leaf-700";
  return (
    <section id="contact" className="section-y bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Let's Connect">
            Call, message or visit us. Our team in Kathmandu answers job seekers and employers directly.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <address className="space-y-4 not-italic">
              <p className="text-lg font-extrabold text-bark">{site.name}</p>
              <Row
                icon={<MapPin className="h-5 w-5" aria-hidden />}
                label="Address"
                copy={[{ value: site.address, label: "address" }]}
              >
                <p className="font-semibold text-bark">{site.address}.</p>
              </Row>
              <Row
                icon={<Phone className="h-5 w-5" aria-hidden />}
                label="Telephone"
                copy={[{ value: site.landline.display, label: "telephone number" }]}
              >
                <a className={link} href={`tel:${site.landline.tel}`}>
                  {site.landline.display}
                </a>
              </Row>
              <Row
                icon={<Smartphone className="h-5 w-5" aria-hidden />}
                label="Mobile"
                copy={site.mobiles.map((m) => ({ value: m.display, label: `mobile number ${m.display}` }))}
              >
                {site.mobiles.map((m) => (
                  <a key={m.tel} className={`${link} leading-8`} href={`tel:${m.tel}`}>
                    {m.display}
                  </a>
                ))}
              </Row>
              <Row
                icon={<Mail className="h-5 w-5" aria-hidden />}
                label="Email"
                copy={[{ value: site.email, label: "email address" }]}
              >
                <a className={`${link} break-all`} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </Row>
              <div className="pt-2">
                <ContactActions />
              </div>
            </address>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-bark/10 shadow-lift">
              <iframe
                title="Brave Gorkha Manpower Services Pvt. Ltd. - Location Map"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-80 w-full border-0 sm:h-[34rem]"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                className="inline-flex items-center gap-2 font-semibold text-forest underline-offset-4 hover:underline"
                href={MAP_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="h-4 w-4" aria-hidden /> Get directions
              </a>
              <a
                className="font-semibold text-forest underline-offset-4 hover:underline"
                href={MAP_SEARCH}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
