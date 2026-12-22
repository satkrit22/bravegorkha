import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { findImage } from "@/lib/images";
import { Reveal } from "./Reveal";

/** Dotted flight route between Kathmandu and Cyprus. Decorative: it claims nothing beyond the route. */
function RouteArt() {
  return (
    <svg viewBox="0 0 560 420" className="h-full w-full" fill="none" aria-hidden>
      <defs>
        <radialGradient id="glowGold" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#C6A15B" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C6A15B" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[90, 150, 210, 270].map((r) => (
        <circle key={r} cx="280" cy="230" r={r} stroke="#fff" strokeOpacity=".06" />
      ))}
      <path
        d="M470 250 C 400 60, 220 40, 96 150"
        stroke="#C6A15B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="2 10"
        className="animate-dash"
        style={{ strokeDashoffset: 0 }}
      />
      <circle cx="470" cy="250" r="30" fill="url(#glowGold)" />
      <circle cx="96" cy="150" r="30" fill="url(#glowGold)" />
      <circle cx="470" cy="250" r="7" fill="#C6A15B" />
      <circle cx="96" cy="150" r="7" fill="#C6A15B" />
      <circle cx="470" cy="250" r="14" stroke="#C6A15B" strokeOpacity=".5" />
      <circle cx="96" cy="150" r="14" stroke="#C6A15B" strokeOpacity=".5" />
      <text x="470" y="292" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700" fontFamily="inherit">
        Kathmandu
      </text>
      <text x="96" y="192" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700" fontFamily="inherit">
        Cyprus
      </text>
    </svg>
  );
}

export function Hero() {
  const photo = findImage("hero");
  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy text-white">
      {photo ? (
        <>
          <Image src={photo} alt="Hospitality professionals at work in a Cyprus hotel restaurant" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy/85 to-navy/55" />
        </>
      ) : (
        <>
          <div className="dots absolute inset-0 -z-10 opacity-60" aria-hidden />
          <div
            className="absolute -left-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-royal/40 blur-3xl animate-drift"
            aria-hidden
          />
        </>
      )}

      <div className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_.85fr] lg:py-36">
        <div>
          <Reveal y={10}>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-sm font-semibold text-gold-300 backdrop-blur">
              <ShieldCheck className="h-4 w-4" aria-hidden /> Your Recruitment Partner for Cyprus
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-7 text-[2.5rem] font-extrabold leading-[1.04] tracking-tightest !text-white sm:text-6xl lg:text-[4.25rem]">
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
              <a href="#jobs" className="btn btn-gold !px-7 !py-3.5">
                Explore Job Categories <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="#contact" className="btn btn-ghost-light !px-7 !py-3.5">
                Contact Our Team
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="hidden lg:block">
          <div className="relative aspect-[4/3] rounded-3xl border border-white/10 bg-white/[.04] p-4 backdrop-blur-sm">
            <RouteArt />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
