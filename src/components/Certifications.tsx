import { Award, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning, certified"
          subtitle="Credentials spanning data science, computer vision and edge AI."
          index="04"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <div className="glass card-hover flex h-full items-start gap-4 rounded-2xl p-6">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-2)]/20 text-[var(--accent-2)] ring-1 ring-inset ring-[var(--border)]">
                  <Award size={22} />
                </span>
                <div>
                  <h3 className="font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                    <BadgeCheck size={13} className="text-[var(--accent-3)]" />
                    {c.issuer}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
