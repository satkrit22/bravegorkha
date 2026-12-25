"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { messages, navLinks, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-lift backdrop-blur-xl" : "bg-white"
      }`}
    >
      <nav
        aria-label="Main"
        className={`container-x relative z-50 flex h-[4.5rem] items-center justify-between gap-6 ${open ? "bg-white" : ""}`}
      >
        <a href="#home" aria-label={`${site.shortName} home`} className="shrink-0">
          <Logo compact />
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`relative rounded-full px-3 py-2 text-[13.5px] font-semibold transition ${
                  active === l.href ? "text-bark" : "text-ink/65 hover:text-bark"
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded bg-leaf" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink(messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-leaf hidden !py-2.5 sm:inline-flex"
          >
            Enquire Now
          </a>
          <button
            className="rounded-full p-2.5 text-bark transition hover:bg-sand xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      <motion.div aria-hidden style={{ scaleX: reduce ? scrollYProgress : progress }} className="h-[3px] origin-left bg-leaf" />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-bark pt-[7.5rem] xl:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="dots absolute inset-0 opacity-40" aria-hidden />
            <ul className="container-x relative flex flex-col py-6">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={reduce ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                  className="border-b border-white/10"
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-4 text-xl font-bold ${
                      active === l.href ? "text-leaf-300" : "text-white"
                    }`}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-8">
                <a
                  href={whatsappLink(messages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-leaf w-full !py-4 text-base"
                >
                  Enquire Now
                </a>
              </li>
              <li className="pt-6 text-sm text-white/70">
                <a href={`tel:${site.mobiles[0].tel}`} className="block py-1 hover:text-leaf-300">
                  {site.mobiles[0].display}
                </a>
                <a href={`mailto:${site.email}`} className="block py-1 hover:text-leaf-300">
                  {site.email}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
