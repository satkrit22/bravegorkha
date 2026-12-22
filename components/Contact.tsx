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
      title="Brave Gorkha Manpower Services Pvt. Ltd. - Location Map"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.487676161444!2d85.3159908!3d27.7331004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19001fc1c297%3A0x1ce2f760a42a72d8!2sBrave%20Gorkha%20Manpower%20Services%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1797911990301!5m2!1sen!2snp"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      className="h-80 w-full border-0 sm:h-[30rem]"
      allowFullScreen
    />
  </div>

  <p className="mt-3 text-sm text-ink/60">
    <a
      className="font-semibold text-forest underline"
      href="https://www.google.com/maps/search/?api=1&query=Brave+Gorkha+Manpower+Services+Pvt.+Ltd."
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
