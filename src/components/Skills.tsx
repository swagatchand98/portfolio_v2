import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiThreedotjs,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiFastapi,
  SiGo,
  SiSocketdotio,
  SiRedis,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiPrisma,
  SiDocker,
  SiGit,
  SiLinux,
  SiStripe,
  SiRazorpay,
} from "react-icons/si";
import { FaAws, FaDatabase } from "react-icons/fa6";
import { skills } from "@/data/skills";
import Section from "./Section";

const iconMap: Record<string, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  framer: SiFramer,
  threejs: SiThreedotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  python: SiPython,
  fastapi: SiFastapi,
  go: SiGo,
  websocket: SiSocketdotio,
  redis: SiRedis,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  firebase: SiFirebase,
  prisma: SiPrisma,
  dynamodb: FaDatabase,
  aws: FaAws,
  docker: SiDocker,
  git: SiGit,
  linux: SiLinux,
  stripe: SiStripe,
  razorpay: SiRazorpay,
};

export default function Skills() {
  return (
    <Section label="Skills & Technologies">
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill, i) => {
          const Icon = iconMap[skill.icon];
          return (
            <li
              key={`${skill.name}-${i}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface/40 px-2.5 py-1.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              {Icon && <Icon className="text-[0.95em]" aria-hidden />}
              <span>{skill.name}</span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
