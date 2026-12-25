import Link from "next/link";
import { Facebook, Instagram, Linkedin, Music2, type LucideIcon } from "lucide-react";
import { jobs } from "@/lib/jobs";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";

const socialIcons: Record<string, LucideIcon> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  tiktok: Music2,
};

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  const h = "text-sm font-bold text-white";
  const a = "text-sm text-white/65 transition hover:text-leaf-300";
  return (
    <footer className="bg-bark-950 text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            A Kathmandu-based manpower recruitment company connecting Nepalese job seekers with employment
            opportunities in Cyprus.
          </p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map(([name, url]) => {
                const Icon = socialIcons[name] ?? Facebook;
                return (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.shortName} on ${name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-leaf-300 hover:text-leaf-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav aria-label="Quick links">
          <h3 className={h}>Quick links</h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link className={a} href={`/${l.href}`}>{l.label}</Link>
              </li>
            ))}
            <li><Link className={a} href="/#apply">Apply Now</Link></li>
          </ul>
        </nav>

        <nav aria-label="Job categories">
          <h3 className={h}>Job categories</h3>
          <ul className="mt-5 space-y-3">
            {jobs.map((j) => (
              <li key={j.slug}><Link className={a} href="/#jobs">{j.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className={h}>Contact</h3>
          <address className="mt-5 space-y-3 text-sm not-italic text-white/65">
            <p>{site.address}.</p>
            <p><a className="hover:text-leaf-300" href={`tel:${site.landline.tel}`}>{site.landline.display}</a></p>
            <p>
              {site.mobiles.map((m) => (
                <a key={m.tel} className="block hover:text-leaf-300" href={`tel:${m.tel}`}>{m.display}</a>
              ))}
            </p>
            <p><a className="break-all hover:text-leaf-300" href={`mailto:${site.email}`}>{site.email}</a></p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-[13px] text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 Brave Gorkha Manpower Services Pvt. Ltd. All Rights Reserved.</p>
          <ul className="flex gap-6">
            <li><Link className="hover:text-leaf-300" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-leaf-300" href="/terms">Terms and Conditions</Link></li>
            <li><Link className="hover:text-leaf-300" href="/#home">Back to top</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
