"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { jobs } from "@/lib/jobs";
import { JobCard } from "./JobCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ALL = "All jobs";

export function JobCategories() {
  const [sector, setSector] = useState<string>(ALL);
  const reduce = useReducedMotion();

  const sectors = useMemo(() => [ALL, ...Array.from(new Set(jobs.map((j) => j.sector)))], []);
  const count = (s: string) => (s === ALL ? jobs.length : jobs.filter((j) => j.sector === s).length);
  const visible = sector === ALL ? jobs : jobs.filter((j) => j.sector === sector);

  return (
    <section id="jobs" className="section-y bg-sand">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Jobs available in Cyprus">
            These are the types of jobs we recruit for. Tap a job to message us on WhatsApp. Availability changes, so we
            confirm current openings when you enquire.
          </SectionHeading>
        </Reveal>

        <div role="group" aria-label="Filter jobs by sector" className="mt-10 flex flex-wrap gap-2.5">
          {sectors.map((s) => {
            const active = s === sector;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => setSector(s)}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "border-leaf bg-leaf text-white shadow-leaf"
                    : "border-bark/20 bg-white text-bark hover:border-leaf hover:text-leaf-700"
                }`}
              >
                {s} <span className={active ? "text-white/75" : "text-ink/45"}>({count(s)})</span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "job" : "jobs"}
        </p>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((job, i) => (
              <motion.li
                key={job.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, delay: reduce ? 0 : Math.min(i, 3) * 0.04 }}
              >
                <JobCard job={job} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
