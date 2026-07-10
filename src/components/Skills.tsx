import { Boxes, BrainCircuit, Cog, LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Boxes,
  BrainCircuit,
  Cog,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools & technologies I work with"
          subtitle="A blend of enterprise SAP expertise, applied AI, and engineering fundamentals."
          index="03"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon] ?? Boxes;
            return (
              <Reveal key={group.title} delay={i * 0.1}>
                <div className="glass card-hover h-full rounded-3xl p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-3)]/20 to-[var(--accent-2)]/20 text-[var(--accent-3)] ring-1 ring-inset ring-[var(--border)]">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[var(--border)] bg-white/5 px-3 py-1.5 text-sm text-[var(--text)]/85 transition hover:border-[var(--accent)]/50 hover:text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
