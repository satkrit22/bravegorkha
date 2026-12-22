import { Mail, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { ContactForm } from "./forms/ContactForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const row = "flex items-start gap-4";
  const ico = "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold";
  const link = "font-semibold text-navy transition hover:text-royal";
  return (
    <section id="contact" className="section-y bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Let's Connect" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <address className="space-y-7 not-italic">
              <p className="text-lg font-extrabold text-navy">{site.name}</p>
              <div className={row}>
                <span className={ico}><MapPin className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/55">Address</p>
                  <p className="font-semibold text-navy">{site.address}.</p>
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Phone className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/55">Telephone</p>
                  <a className={link} href={`tel:${site.landline.tel}`}>{site.landline.display}</a>
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Smartphone className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/55">Mobile</p>
                  {site.mobiles.map((m) => (
                    <a key={m.tel} className={`${link} block`} href={`tel:${m.tel}`}>{m.display}</a>
                  ))}
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Mail className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm text-ink/55">Email</p>
                  <a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </div>
              <a
                href={whatsappLink("Hello Brave Gorkha, I would like to enquire about opportunities in Cyprus.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn !bg-[#1FA855] !px-6 text-white hover:!bg-[#178a45]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
              </a>
            </address>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-navy/10 bg-mist p-6 sm:p-9">
              <h3 className="mb-6 text-xl font-extrabold">Send an enquiry</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-navy/10 shadow-lift">
            <iframe
              title="Map showing Samakhusi, Kathmandu"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 sm:h-[26rem]"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-sm text-ink/60">
            <a
              className="font-semibold text-royal underline"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
