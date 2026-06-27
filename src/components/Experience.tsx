import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { experience } from "@/data/experience";
import Section from "./Section";

export default function Experience() {
  return (
    <Section label="Experience">
      <div className="space-y-7">
        {experience.map((job) => (
          <div key={job.company}>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="font-medium text-foreground">
                {job.href ? (
                  <a
                    href={job.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-accent"
                  >
                    {job.company}
                    <FaArrowUpRightFromSquare className="text-[0.7em] text-faint transition-colors group-hover:text-accent" />
                  </a>
                ) : (
                  job.company
                )}
                <span className="text-muted"> · {job.role}</span>
              </h3>
              <span className="shrink-0 text-xs text-faint">{job.period}</span>
            </div>

            <ul className="mt-2.5 space-y-1.5">
              {job.points.map((point, i) => (
                <li
                  key={i}
                  className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:size-1 before:rounded-full before:bg-accent/70"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
