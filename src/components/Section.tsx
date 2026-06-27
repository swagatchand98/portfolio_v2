import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  /** Small uppercase label shown above the content, e.g. "Experience". */
  label: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ label, children, className }: SectionProps) {
  return (
    <Reveal>
      <section className={`mt-14 ${className ?? ""}`}>
        <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-faint">
          {label}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}
