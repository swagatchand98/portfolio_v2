import type { IconType } from "react-icons";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaXTwitter,
  FaRegFileLines,
} from "react-icons/fa6";
import { socials, type SocialLink } from "@/data/profile";

const iconMap: Record<SocialLink["icon"], IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: FaEnvelope,
  twitter: FaXTwitter,
  resume: FaRegFileLines,
};

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      {socials.map((s) => {
        const Icon = iconMap[s.icon];
        const isExternal = s.href.startsWith("http");
        return (
          <li key={s.label}>
            <a
              href={s.href}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : s.icon === "resume"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              className="group inline-flex items-center gap-1.5 text-muted hover:text-accent"
            >
              <Icon className="text-[0.95em] opacity-80 group-hover:opacity-100" />
              <span>{s.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
