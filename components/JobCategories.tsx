import { findImage } from "@/lib/images";
import { jobs } from "@/lib/jobs";
import { JobCard } from "./JobCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function JobCategories() {
  return (
    <section id="jobs" className="section-y bg-mist">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Job categories">
            Choose an occupation to send an enquiry. Opportunities are enquiry-based and listed here as categories, not
            confirmed vacancies.
          </SectionHeading>
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {jobs.map((job, i) => (
            <li key={job.slug}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <JobCard job={job} image={findImage(`jobs/${job.slug}`)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
