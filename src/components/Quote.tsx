import { FaQuoteLeft } from "react-icons/fa6";
import { quote } from "@/data/education";
import Reveal from "./Reveal";

export default function Quote() {
  return (
    <Reveal>
      <figure className="mt-20 flex flex-col items-center text-center">
        <FaQuoteLeft className="text-2xl text-accent/40" aria-hidden />
        <blockquote className="mt-5 max-w-md font-serif text-2xl italic leading-snug text-foreground">
          {quote.text}
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-faint">
          <span className="h-px w-8 bg-border-strong" />
          {quote.author}
          <span className="h-px w-8 bg-border-strong" />
        </figcaption>
      </figure>
    </Reveal>
  );
}
