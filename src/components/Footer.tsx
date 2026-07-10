import { Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--accent-3)] to-[var(--accent-2)] text-xs font-bold text-[#060713]">
            VB
          </span>
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-[var(--muted)] transition hover:text-white"
          >
            <Mail size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] transition hover:text-white"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
