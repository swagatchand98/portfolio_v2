import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { projects } from "@/data/projects";
import Section from "./Section";

export default function Projects() {
  return (
    <Section label="Selected Work">
      <div className="space-y-5">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-xl border border-border bg-surface/40 p-4 transition-colors hover:border-border-strong hover:bg-surface"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-medium text-foreground">{project.name}</h3>
              <div className="flex items-center gap-3 text-faint">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="transition-colors hover:text-accent"
                  >
                    <FaGithub className="text-base" />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} live site`}
                    className="transition-colors hover:text-accent"
                  >
                    <FaArrowUpRightFromSquare className="text-sm" />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border px-2 py-0.5 text-xs text-faint"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
