import { MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experience"
          title="A journey across SAP, AI & the racetrack"
          subtitle="From enterprise consulting to deep-learning research and competitive motorsport engineering."
          index="02"
        />

        <div className="relative pl-6 sm:pl-8">
          {/* vertical rail */}
          <div className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-[var(--accent-3)] via-[var(--accent)] to-transparent" />

          <div className="space-y-10">
            {experience.map((company, i) => (
              <Reveal key={company.company} delay={i * 0.05}>
                <div className="relative">
                  {/* node */}
                  <span className="absolute -left-6 top-6 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-soft)] text-[10px] font-bold text-[var(--accent-3)] sm:-left-8">
                    {company.logoText}
                  </span>

                  <div className="glass card-hover rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-xl font-bold">{company.company}</h3>
                      <span className="rounded-full border border-[var(--border)] bg-white/5 px-3 py-1 text-[11px] text-[var(--muted)]">
                        {company.duration}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      {company.roles.map((role) => (
                        <div
                          key={role.title}
                          className="rounded-2xl border border-[var(--border)] bg-white/[0.02] p-4"
                        >
                          <h4 className="font-semibold text-[var(--accent-3)]">
                            {role.title}
                          </h4>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--muted)]">
                            <span>{role.period}</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={12} />
                              {role.location}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text)]/85">
                            {role.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {role.tags.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-[11px] text-[var(--muted)]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
