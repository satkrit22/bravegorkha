import { jobs } from "@/lib/jobs";
import { JobCard } from "./JobCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function JobCategories() {
  return (
    <section id="jobs" className="section-y bg-sand">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Jobs available in Cyprus">
            These are the types of jobs we recruit for. Tap a job to message us on WhatsApp. Availability changes, so we
            confirm current openings when you enquire.
          </SectionHeading>
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {jobs.map((job, i) => (
            <li key={job.slug}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <JobCard job={job} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
