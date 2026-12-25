"use client";

import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { messages, site, whatsappLink } from "@/lib/site";

/** Back-to-top button, desktop WhatsApp button, and a Call / WhatsApp bar for phones. */
export function QuickActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-center gap-3 md:bottom-6 md:right-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          tabIndex={showTop ? 0 : -1}
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-bark text-white shadow-lg transition duration-300 hover:bg-leaf ${
            showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp className="h-5 w-5" aria-hidden />
        </button>
        <a
          href={whatsappLink(messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Brave Gorkha on WhatsApp"
          className="hidden h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lg transition hover:scale-105 hover:bg-[#178a45] md:flex"
        >
          <MessageCircle className="h-7 w-7" aria-hidden />
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-bark/10 bg-white/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(58,26,18,.25)] backdrop-blur md:hidden">
        <a
          href={`tel:${site.mobiles[0].tel}`}
          className="btn btn-bark !py-3"
          aria-label={`Call ${site.mobiles[0].display}`}
        >
          <Phone className="h-4 w-4" aria-hidden /> Call us
        </a>
        <a
          href={whatsappLink(messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn !bg-[#1FA855] !py-3 text-white hover:!bg-[#178a45]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
        </a>
      </div>
    </>
  );
}
