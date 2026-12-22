import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import type { Job } from "@/lib/jobs";
import { mailLink, messages, whatsappLink } from "@/lib/site";

export function JobCard({ job }: { job: Job }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-bark/10 bg-white shadow-lift transition duration-300 hover:-translate-y-1.5 hover:border-leaf/60">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={job.image}
          alt={job.alt}
          fill
          sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-bark/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {job.sector}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-extrabold">{job.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{job.description}</p>

        <h4 className="mt-5 text-sm font-bold text-bark">What the work involves</h4>
        <ul className="mt-2 flex-1 space-y-2">
          {job.duties.map((d) => (
            <li key={d} className="flex gap-2.5 text-sm leading-snug text-ink/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
              {d}
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink(messages.job(job.title))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about this job: ${job.title} (opens WhatsApp)`}
          className="btn btn-bark mt-6 w-full group-hover:bg-leaf"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Enquire About This Job
        </a>
        <a
          href={mailLink(`Enquiry: ${job.title} job in Cyprus`, messages.job(job.title))}
          className="mt-3 text-center text-sm font-semibold text-forest underline-offset-4 hover:underline"
        >
          or enquire by email
        </a>
      </div>
    </article>
  );
}
