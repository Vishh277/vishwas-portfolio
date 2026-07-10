import { Linkedin, Mail, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section-pad px-6">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="glass glow-ring relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--accent-3)]/10 via-transparent to-[var(--accent-2)]/10" />
            <div className="relative">
              <span className="inline-block rounded-full border border-[var(--border)] bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent-3)]">
                Contact
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s build something <span className="gradient-text">great</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
                Whether it&apos;s an SAP PP/PM challenge, an AI project, or just a
                conversation about engineering — I&apos;d love to hear from you.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-3)] via-[var(--accent)] to-[var(--accent-2)] px-6 py-3 text-sm font-semibold text-[#060713] transition hover:opacity-90"
                >
                  <Mail size={16} />
                  {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Linkedin size={16} />
                  Connect on LinkedIn
                </a>
              </div>

              <p className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
                <MapPin size={15} className="text-[var(--accent-3)]" />
                {profile.location}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
