export type SocialLink = {
  label: string;
  href: string;
  /** react-icons key resolved in SocialLinks.tsx */
  icon: "github" | "linkedin" | "email" | "twitter" | "resume";
};

export const profile = {
  name: "Swagat Saswat Chand",
  role: "Software & Growth Engineer",
  location: "Bengaluru, India",
  /** GitHub username — also used for the contributions heatmap */
  githubUsername: "swagatchand98",
  /** Avatar lives at /public/avatar.jpg — Header falls back to a monogram if absent */
  avatar: "/avatar.jpg",
  monogram: "SC",
  bio: "I'm a full-stack & growth engineer who likes turning messy problems into refined, fast products — across the web, backend, and desktop. I care about clean architecture, sharp UI details, and shipping things people actually use.",
  intro:
    "Currently a Founding Engineer at Synseis, building a flagship desktop app and the cloud infrastructure behind it. Before that I shipped production web and mobile experiences at Nexathread. I enjoy working end-to-end — from pixel-perfect interfaces to scalable APIs on AWS.",
  resume: "/resume.pdf",
} as const;

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/swagatchand98",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/swagat-chand-947a6b2ba",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:swagatsaswatchand@gmail.com",
    icon: "email",
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: "resume",
  },
];
