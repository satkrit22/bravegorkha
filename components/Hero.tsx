import Image from "next/image";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { messages, site, whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";

const tiles = [
  { src: "/images/jobs/waiter-waitress.webp", alt: "Waiter serving guests at a restaurant", className: "row-span-2 aspect-[3/4.3]" },
  { src: "/images/jobs/continental-cook.webp", alt: "Cook preparing food in a professional kitchen", className: "aspect-[4/3]" },
  { src: "/images/jobs/housekeeping-staff.webp", alt: "Housekeeper making a hotel bed", className: "aspect-[4/3]" },
];

const strip = [
  {
    icon: Phone,
    label: "Call us",
    value: site.mobiles[0].display,
    href: `tel:${site.mobiles[0].tel}`,
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with our team",
    href: whatsappLink(messages.general),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "Send us an email",
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: "Samakhusi, Kathmandu",
    href: "#contact",
    external: false,
  },
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-bark text-white">
      <div className="dots absolute inset-0 -z-10 opacity-50" aria-hidden />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 70% at 8% 0%, rgba(15,127,58,.38), transparent 70%), radial-gradient(45% 60% at 100% 100%, rgba(82,41,29,.9), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="container-x grid items-center gap-12 pb-10 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_.9fr] lg:gap-14 lg:pb-10 lg:pt-14">
        <div>
          <Reveal y={10}>
            <p className="inline-flex items-center gap-2 rounded-full border border-leaf-300/40 bg-white/5 px-4 py-1.5 text-sm font-semibold text-leaf-300 backdrop-blur">
              <ShieldCheck className="h-4 w-4" aria-hidden /> Your Recruitment Partner for Cyprus
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.04] tracking-tightest !text-white sm:text-6xl lg:text-[3.7rem]">
              Connecting Nepalese Talent with Opportunities in Cyprus.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Brave Gorkha Manpower Services Pvt. Ltd. is committed to connecting reliable, hardworking and skilled
              Nepalese workers with employment opportunities in Cyprus across hospitality, housekeeping, cleaning,
              agriculture and other essential industries.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#jobs" className="btn btn-light !px-7 !py-3.5">
                Explore Job Categories <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="#contact" className="btn btn-ghost-light !px-7 !py-3.5">
                Contact Our Team
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3 sm:gap-4 lg:w-full lg:max-w-[28rem] lg:justify-self-end xl:max-w-[30rem]">
            {tiles.map((t, i) => (
              <div key={t.src} className={`relative overflow-hidden rounded-2xl ring-1 ring-white/15 ${t.className}`}>
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width:1024px) 20vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bark-950/40 to-transparent" aria-hidden />
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="container-x pb-10 sm:pb-12">
        <Reveal delay={0.3}>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {strip.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="bg-bark-950/70 backdrop-blur">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 p-5 transition hover:bg-leaf/25"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-leaf-300 transition group-hover:bg-leaf group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-white/60">{label}</span>
                    <span className="block truncate text-sm font-bold text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
