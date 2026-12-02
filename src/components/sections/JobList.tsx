"use client";

import { Briefcase, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { CandidateForm } from "@/components/forms/CandidateForm";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { Job } from "@/lib/content";

/** Open roles with an apply flow in a modal. Listings come from content/jobs. */
export function JobList({ jobs }: { jobs: Job[] }) {
  const [applying, setApplying] = useState<Job | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <ul className="flex flex-col gap-4">
        {jobs.map((job) => {
          const open = expanded === job.slug;
          return (
            <li key={job.slug} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-[1.2rem] font-bold">{job.title}</h3>
                  <p className="mt-1 text-slate">{job.company}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.9rem] text-ink">
                    <li className="flex items-center gap-1.5">
                      <MapPin className="size-4 text-blue" aria-hidden="true" />
                      <span className="sr-only">Location: </span>
                      {job.location}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Clock className="size-4 text-blue" aria-hidden="true" />
                      <span className="sr-only">Experience: </span>
                      {job.experience}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Briefcase className="size-4 text-blue" aria-hidden="true" />
                      <span className="sr-only">Employment type: </span>
                      {job.employmentType}
                    </li>
                  </ul>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    variant="secondary"
                    aria-expanded={open}
                    aria-controls={`job-${job.slug}`}
                    onClick={() => setExpanded(open ? null : job.slug)}
                  >
                    {open ? "Hide details" : "View details"}
                  </Button>
                  <Button onClick={() => setApplying(job)}>Apply now</Button>
                </div>
              </div>
              <div
                id={`job-${job.slug}`}
                hidden={!open}
                className="prose-hb mt-6 border-t border-line pt-6 text-[1rem]"
                dangerouslySetInnerHTML={{ __html: job.html }}
              />
            </li>
          );
        })}
      </ul>

      <Modal
        open={Boolean(applying)}
        onClose={() => setApplying(null)}
        title={applying ? `Apply: ${applying.title}` : "Apply"}
        description={applying ? `${applying.company}, ${applying.location}` : undefined}
      >
        {applying ? <CandidateForm jobRef={`${applying.title} (${applying.slug})`} idPrefix="apply-" /> : null}
      </Modal>
    </>
  );
}
