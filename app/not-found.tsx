import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { messages, whatsappLink } from "@/lib/site";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <header className="border-b border-bark/10 bg-white">
        <div className="container-x flex h-[4.5rem] items-center">
          <Link href="/" aria-label="Brave Gorkha home">
            <Logo compact />
          </Link>
        </div>
      </header>
      <main className="relative isolate overflow-hidden bg-bark text-white">
        <div className="dots absolute inset-0 -z-10 opacity-50" aria-hidden />
        <div className="container-x py-28 text-center sm:py-36">
          <p className="text-7xl font-extrabold text-leaf-300 sm:text-8xl">404</p>
          <h1 className="mt-4 text-3xl font-extrabold !text-white sm:text-4xl">This page could not be found</h1>
          <p className="mx-auto mt-4 max-w-md text-white/75">
            The link may be old or mistyped. Go back to the home page, or contact our team directly.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn btn-light !px-7 !py-3.5">
              Back to home
            </Link>
            <a
              href={whatsappLink(messages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light !px-7 !py-3.5"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
