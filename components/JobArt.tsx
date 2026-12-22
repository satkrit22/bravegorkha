import {
  BedDouble,
  ChefHat,
  ConciergeBell,
  Fish,
  Home,
  SprayCan,
  UtensilsCrossed,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import type { JobCategory } from "@/lib/jobs";

export const jobIcons: Record<JobCategory["icon"], LucideIcon> = {
  sushi: Fish,
  chef: ChefHat,
  waiter: UtensilsCrossed,
  housekeeping: BedDouble,
  cleaner: SprayCan,
  agri: Wheat,
  reception: ConciergeBell,
  domestic: Home,
};

/** Illustrated fallback shown until a real photograph is added to /public/images. */
export function JobArt({ icon, className = "" }: { icon: LucideIcon; className?: string }) {
  const Icon = icon;
  return (
    <div
      aria-hidden
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-navy-800 to-royal ${className}`}
    >
      <div className="dots absolute inset-0 opacity-70" />
      <svg className="absolute -right-10 -top-10 h-56 w-56 text-gold/25" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="26" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="0.6" />
      </svg>
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-white/5 backdrop-blur-sm">
        <Icon className="h-11 w-11 text-gold" strokeWidth={1.4} />
      </div>
    </div>
  );
}
