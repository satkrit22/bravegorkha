import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Logo } from "./Logo";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-bark/10 bg-white">
        <div className="container-x flex h-[4.5rem] items-center justify-between">
          <Link href="/" aria-label="Brave Gorkha home"><Logo compact /></Link>
          <Link href="/" className="text-sm font-semibold text-forest hover:underline">Back to website</Link>
        </div>
      </header>
      <main className="container-x max-w-3xl py-16">
        <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-ink/55">Last updated: {updated}</p>
        <div className="mt-10 space-y-5 leading-relaxed text-ink/80 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-extrabold [&_a]:text-forest [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
