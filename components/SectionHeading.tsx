import type { ReactNode } from "react";

export function SectionHeading({
  title,
  children,
  light = false,
  className = "",
}: {
  title: string;
  children?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <span aria-hidden className={`mb-5 block h-[3px] w-12 ${light ? "bg-leaf-300" : "bg-leaf"}`} />
      <h2 className={`text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-[2.6rem] ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {children && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-white/75" : "text-ink/75"}`}>{children}</p>
      )}
    </div>
  );
}
