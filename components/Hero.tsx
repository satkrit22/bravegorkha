import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const tiles = [
  { src: "/images/jobs/waiter-waitress.webp", alt: "Waiter serving guests at a restaurant", className: "row-span-2 aspect-[3/4.3]" },
  { src: "/images/jobs/continental-cook.webp", alt: "Cook preparing food in a professional kitchen", className: "aspect-[4/3]" },
  { src: "/images/jobs/housekeeping-staff.webp", alt: "Housekeeper making a hotel bed", className: "aspect-[4/3]" },
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-bark text-white">
      <div className="dots absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div
        className="absolute -left-40 -top-20 -z-10 h-[34rem] w-[34rem] rounded-full bg-leaf/35 blur-3xl animate-drift"
        aria-hidden
      />
      <div className="absolute -bottom-40 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-bark-800/80 blur-3xl" aria-hidden />

      <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:py-32">
        <div>
          <Reveal y={10}>
            <p className="inline-flex items-center gap-2 rounded-full border border-leaf-300/40 bg-white/5 px-4 py-1.5 text-sm font-semibold text-leaf-300 backdrop-blur">
              <ShieldCheck className="h-4 w-4" aria-hidden /> Your Recruitment Partner for Cyprus
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-7 text-[2.5rem] font-extrabold leading-[1.04] tracking-tightest !text-white sm:text-6xl lg:text-[4.1rem]">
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
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3 sm:gap-4 lg:max-w-none">
            {tiles.map((t, i) => (
              <div
                key={t.src}
                className={`relative overflow-hidden rounded-2xl ring-1 ring-white/15 ${t.className} ${i === 0 ? "" : ""}`}
              >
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
    </section>
  );
}
