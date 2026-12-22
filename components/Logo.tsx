import Image from "next/image";

type Props = { variant?: "dark" | "light"; compact?: boolean; className?: string };

export function LogoMark({ size = 48, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <Image
      src="/images/logo.jpeg"
      alt="Brave Gorkha Manpower Services logo"
      width={size}
      height={size}
      priority
      sizes={`${size}px`}
      className={`shrink-0 rounded-full object-cover ${onDark ? "ring-2 ring-white/90" : ""}`}
    />
  );
}

export function Logo({ variant = "dark", compact = false, className = "" }: Props) {
  const light = variant === "light";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={compact ? 46 : 56} onDark={light} />
      <span className="leading-none">
        <span className={`block text-[1.05rem] font-extrabold tracking-[0.12em] ${light ? "text-white" : "text-bark"}`}>
          BRAVE GORKHA
        </span>
        <span
          className={`mt-1 block text-[0.62rem] font-semibold tracking-[0.28em] ${light ? "text-leaf-300" : "text-leaf"}`}
        >
          MANPOWER SERVICES
        </span>
      </span>
    </span>
  );
}
