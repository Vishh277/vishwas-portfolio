import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section-pad px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Education" title="Academic background" index="05" />

        <div className="space-y-5">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.1}>
              <div className="glass card-hover flex items-start gap-5 rounded-3xl p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-3)]/20 to-[var(--accent)]/20 text-[var(--accent-3)] ring-1 ring-inset ring-[var(--border)]">
                  <GraduationCap size={24} />
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{e.school}</h3>
                    <span className="text-xs text-[var(--muted)]">{e.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--muted)]">{e.degree}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
