import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { site } from "@/lib/site";
import { ContactActions } from "./ContactActions";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const row = "flex items-start gap-4";
  const ico = "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bark text-leaf-300";
  const link = "font-semibold text-bark transition hover:text-leaf-700";
  return (
    <section id="contact" className="section-y bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Let's Connect" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <address className="space-y-7 not-italic">
              <p className="text-lg font-extrabold text-bark">{site.name}</p>
              <div className={row}>
                <span className={ico}><MapPin className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/60">Address</p>
                  <p className="font-semibold text-bark">{site.address}.</p>
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Phone className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/60">Telephone</p>
                  <a className={link} href={`tel:${site.landline.tel}`}>{site.landline.display}</a>
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Smartphone className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/60">Mobile</p>
                  {site.mobiles.map((m) => (
                    <a key={m.tel} className={`${link} block`} href={`tel:${m.tel}`}>{m.display}</a>
                  ))}
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Mail className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/60">Email</p>
                  <a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </div>
              <ContactActions />
            </address>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-bark/10 shadow-lift">
              <iframe
                title="Map showing Samakhusi, Kathmandu"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 sm:h-[30rem]"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-sm text-ink/60">
              <a
                className="font-semibold text-forest underline"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
