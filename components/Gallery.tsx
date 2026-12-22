import Image from "next/image";
import { findImage } from "@/lib/images";
import { gallerySlots } from "@/lib/jobs";
import { JobArt } from "./JobArt";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { BedDouble, ChefHat, Users, UtensilsCrossed, Wheat, ConciergeBell, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  restaurant: ConciergeBell,
  chefs: ChefHat,
  housekeeping: BedDouble,
  service: UtensilsCrossed,
  farm: Wheat,
  workforce: Users,
};

const spans = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "",
  "",
  "sm:col-span-2",
];

export function Gallery() {
  return (
    <section id="gallery" className="section-y bg-mist">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Gallery">The environments and professions our candidates work in.</SectionHeading>
        </Reveal>
        <ul className="mt-14 grid auto-rows-[14rem] gap-4 sm:grid-cols-4">
          {gallerySlots.map((g, i) => {
            const src = findImage(`gallery/${g.slug}`);
            return (
              <li key={g.slug} className={`group relative overflow-hidden rounded-2xl ${spans[i]}`}>
                {src ? (
                  <Image src={src} alt={g.alt} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                ) : (
                  <JobArt icon={icons[g.slug]} />
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-4 pt-12">
                  <p className="text-sm font-bold text-white">{g.label}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
