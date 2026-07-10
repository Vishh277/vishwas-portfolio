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
        />

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--accent-3)] via-[var(--accent)] to-transparent md:left-1/2" />

          <div className="space-y-12">
            {experience.map((company, i) => (
              <Reveal key={company.company} delay={i * 0.05}>
                <div
                  className={`relative md:flex ${
                    i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <span className="absolute left-4 top-2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent-3)] to-[var(--accent-2)] text-[11px] font-bold text-[#060713] md:left-1/2">
                    {company.logoText}
                  </span>

                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      i % 2 === 0 ? "md:mr-auto md:pr-4" : "md:ml-auto md:pl-4"
                    }`}
                  >
                    <div className="glass card-hover rounded-3xl p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-xl font-bold">{company.company}</h3>
                        <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-[var(--muted)]">
                          {company.duration}
                        </span>
                      </div>

                      <div className="mt-5 space-y-5">
                        {company.roles.map((role) => (
                          <div
                            key={role.title}
                            className="border-l-2 border-white/10 pl-4"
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
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
