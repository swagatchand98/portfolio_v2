import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border pt-6 text-xs text-faint">
      <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>
          Built with{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent"
          >
            Next.js
          </a>{" "}
          &amp; Tailwind
        </span>
      </div>
    </footer>
  );
}
