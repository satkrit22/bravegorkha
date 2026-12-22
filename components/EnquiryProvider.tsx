"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ContactForm } from "./forms/ContactForm";

type Ctx = { openEnquiry: (category?: string) => void };
const EnquiryContext = createContext<Ctx>({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<string | undefined>();
  const [nonce, setNonce] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const openEnquiry = useCallback((c?: string) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setCategory(c);
    setNonce((n) => n + 1);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input:not([type=hidden]):not([tabindex='-1'])")?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]):not([tabindex="-1"]), select, textarea',
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const title = category ? `Enquire about: ${category}` : "Enquire now";

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button aria-label="Close enquiry form" className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={close} tabIndex={-1} />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-title"
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-8"
              initial={reduce ? false : { y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-2 text-navy/60 transition hover:bg-mist hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
              <h2 id="enquiry-title" className="pr-10 text-2xl font-extrabold tracking-tight">
                {title}
              </h2>
              <p className="mb-6 mt-2 text-sm leading-relaxed text-ink/70">
                Send us your details and our team will reply. This is an enquiry only. It does not confirm a vacancy.
              </p>
              <ContactForm
                key={nonce}
                category={category}
                presetSubject={category ? `Enquiry about ${category}` : "General enquiry"}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryContext.Provider>
  );
}
