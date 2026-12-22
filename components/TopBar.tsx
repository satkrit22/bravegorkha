import { Globe2, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function TopBar() {
  const item = "inline-flex items-center gap-2";
  return (
    <div className="bg-bark-950 text-[13px] text-white/80">
      <div className="container-x flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className={item}>
            <MapPin className="h-3.5 w-3.5 text-leaf-300" aria-hidden /> Kathmandu, Nepal
          </span>
          <a href={`mailto:${site.email}`} className={`${item} hidden transition hover:text-leaf-300 sm:inline-flex`}>
            <Mail className="h-3.5 w-3.5 text-leaf-300" aria-hidden /> {site.email}
          </a>
          <a href={`tel:${site.mobiles[0].tel}`} className={`${item} transition hover:text-leaf-300`}>
            <Phone className="h-3.5 w-3.5 text-leaf-300" aria-hidden /> {site.mobiles[0].display}
          </a>
        </div>
        <span className={`${item} hidden md:inline-flex`}>
          <Globe2 className="h-3.5 w-3.5 text-leaf-300" aria-hidden /> Cyprus Recruitment Services
        </span>
      </div>
    </div>
  );
}
