"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** A photo that fills its (relatively positioned) parent and opens full size in a dialog when clicked. */
export function ZoomImage({
  src,
  alt,
  sizes,
  caption,
  priority = false,
  className = "object-cover",
}: {
  src: string;
  alt: string;
  sizes: string;
  caption?: string;
  priority?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        e.preventDefault(); // the close button is the only control in the dialog
        closeBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View larger photo: ${alt}`}
        className="group absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden"
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={className} />
        <span
          aria-hidden
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-bark/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-bark-950/90 p-4 backdrop-blur-sm"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
          >
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-bark transition hover:bg-leaf-300"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[3/4] h-[80vh] max-w-[94vw]" onClick={(e) => e.stopPropagation()}>
              <Image src={src} alt={alt} fill sizes="90vw" className="rounded-xl object-contain" />
            </div>
            {caption && <p className="text-sm font-semibold text-white/90">{caption}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
