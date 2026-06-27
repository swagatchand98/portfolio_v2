import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { FaLocationDot } from "react-icons/fa6";
import { profile } from "@/data/profile";
import SocialLinks from "./SocialLinks";

/** Returns the first avatar file that actually exists in /public, else null. */
function resolveAvatar(): string | null {
  const candidates = [
    "swagat.jpeg",
    "avatar.jpg",
    "avatar.jpeg",
    "avatar.png",
    "avatar.webp",
  ];
  for (const file of candidates) {
    if (existsSync(path.join(process.cwd(), "public", file))) {
      return `/${file}`;
    }
  }
  return null;
}

export default function Header() {
  const avatar = resolveAvatar();

  return (
    <header>
      <div className="flex items-center gap-4">
        {avatar ? (
          <Image
            src={avatar}
            alt={profile.name}
            width={72}
            height={72}
            priority
            className="size-[72px] rounded-full object-cover ring-1 ring-border-strong"
          />
        ) : (
          <div
            aria-hidden
            className="flex size-[72px] items-center justify-center rounded-full bg-accent-soft text-xl font-semibold text-accent ring-1 ring-border-strong"
          >
            {profile.monogram}
          </div>
        )}

        <div className="min-w-0">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            {profile.name}
          </h1>
          <p className="mt-0.5 text-sm text-muted">{profile.role}</p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-faint">
            <FaLocationDot className="text-[0.9em]" />
            {profile.location}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <SocialLinks />
      </div>

      <p className="mt-6 text-[15px] leading-relaxed text-muted">
        {profile.bio}
      </p>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        {profile.intro}
      </p>
    </header>
  );
}
