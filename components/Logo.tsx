type Props = { variant?: "dark" | "light"; compact?: boolean; className?: string };

/** BG monogram: a shield with a rising gorkha-blade stroke through the B and G. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Brave Gorkha logo" className="shrink-0">
      <defs>
        <linearGradient id="bgGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E3C98F" />
          <stop offset="1" stopColor="#B38D45" />
        </linearGradient>
      </defs>
      <path d="M24 2 43 8.5v14.2c0 11.6-7.7 19.6-19 23.3C12.7 42.300 5 34.300 5 22.700V8.500z" fill="#10243A" />
      <path
        d="M24 5.200 40.200 10.700v12c0 9.900-6.400 16.700-16.200 20.100C14.200 39.400 7.800 32.600 7.800 22.700v-12z"
        fill="none"
        stroke="url(#bgGold)"
        strokeWidth="1.500"
      />
      {/* B */}
      <path
        d="M14 14.500h6.200c2.700 0 4.300 1.400 4.300 3.600 0 1.600-.9 2.700-2.300 3.200 1.800.4 2.900 1.700 2.900 3.600 0 2.600-1.900 4.100-4.900 4.100H14z m3 2.400v3.100h2.900c1.200 0 1.900-.6 1.900-1.600s-.7-1.500-1.900-1.500z m0 5.400v3.400h3.200c1.300 0 2.100-.7 2.100-1.700s-.8-1.700-2.100-1.700z"
        fill="#fff"
        fillRule="evenodd"
      />
      {/* G */}
      <path
        d="M34.800 18.200c-.7-1.200-2-1.900-3.600-1.900-2.800 0-4.700 2.200-4.700 5.100s1.900 5.100 4.800 5.100c1.800 0 3-.7 3.700-1.800v-1.200h-3.500v-2.200h6.100v4.500c-1.300 2.300-3.600 3.800-6.500 3.800-4.500 0-7.800-3.200-7.800-8.200s3.300-8.200 7.800-8.200c3 0 5.300 1.400 6.500 3.700z"
        fill="url(#bgGold)"
        transform="translate(1.500 0) scale(.92) translate(1.800 1.300)"
      />
      {/* blade stroke */}
      <path d="M13 36.500 36 30.800" stroke="url(#bgGold)" strokeWidth="1.600" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ variant = "dark", compact = false, className = "" }: Props) {
  const main = variant === "dark" ? "text-navy" : "text-white";
  const sub = variant === "dark" ? "text-royal" : "text-gold-300";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={compact ? 38 : 46} />
      <span className="leading-none">
        <span className={`block text-[1.05rem] font-extrabold tracking-[0.12em] ${main}`}>BRAVE GORKHA</span>
        <span className={`mt-1 block text-[0.62rem] font-semibold tracking-[0.28em] ${sub}`}>MANPOWER SERVICES</span>
      </span>
    </span>
  );
}
