"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { JobCategory } from "@/lib/jobs";
import { useEnquiry } from "./EnquiryProvider";
import { JobArt, jobIcons } from "./JobArt";

export function JobCard({ job, image }: { job: JobCategory; image: string | null }) {
  const { openEnquiry } = useEnquiry();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-lift transition duration-300 hover:-translate-y-1.5 hover:border-gold/60">
      <div className="relative aspect-[4/3] overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={job.alt}
            fill
            sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full transition duration-700 group-hover:scale-105">
            <JobArt icon={jobIcons[job.icon]} />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/50 to-transparent" aria-hidden />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-extrabold">{job.title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/70">{job.description}</p>
        <button
          onClick={() => openEnquiry(job.title)}
          aria-label={`Enquire about this job: ${job.title}`}
          className="mt-6 inline-flex items-center justify-between rounded-full bg-navy px-5 py-3 text-sm font-bold text-white transition group-hover:bg-gold group-hover:text-navy"
        >
          Enquire About This Job
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </button>
      </div>
    </article>
  );
}
