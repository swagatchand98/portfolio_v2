import { education } from "@/data/education";
import Section from "./Section";

export default function Education() {
  return (
    <Section label="Education">
      <div className="space-y-4">
        {education.map((edu) => (
          <div
            key={edu.school}
            className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <div>
              <h3 className="font-medium text-foreground">{edu.school}</h3>
              <p className="text-sm text-muted">{edu.degree}</p>
            </div>
            <span className="shrink-0 text-xs text-faint">{edu.period}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
