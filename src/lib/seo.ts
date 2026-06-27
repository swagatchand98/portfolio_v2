import { profile, socials } from "@/data/profile";

/** Canonical production URL — single source of truth for all SEO. */
export const siteUrl = "https://swagatchand.me";
export const siteName = `${profile.name} — Portfolio`;
export const ogImageAlt = `${profile.name} · ${profile.role}`;

/** Profiles Google can link to this person (schema.org sameAs). */
export const sameAs = socials
  .filter((s) => s.icon === "github" || s.icon === "linkedin")
  .map((s) => s.href);

export const keywords = [
  profile.name,
  "Swagat Chand",
  "Software Engineer",
  "Full Stack Developer",
  "Growth Engineer",
  "Frontend Developer",
  "Next.js Developer",
  "React Developer",
  "TypeScript",
  "Node.js",
  "AWS",
  "Web Developer Bengaluru",
  "Portfolio",
];

/** schema.org Person structured data for rich results. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/swagat.jpeg`,
    jobTitle: profile.role,
    email: "swagatsaswatchand@gmail.com",
    description: profile.bio,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Jain University, Bangalore",
    },
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "AWS",
      "Full Stack Development",
    ],
    sameAs,
  };
}
