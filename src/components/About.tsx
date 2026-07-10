import { GraduationCap, Languages as LangIcon, Quote } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile, languages } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Where manufacturing meets machine learning"
          index="01"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="glass card-hover h-full rounded-3xl p-8">
              <Quote className="text-[var(--accent-2)]" size={30} />
              <p className="mt-4 text-lg leading-relaxed text-[var(--text)]/90">
                {profile.summary}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[var(--muted)]">
                {profile.headline}
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <div className="glass card-hover rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-[var(--accent-3)]">
                    <LangIcon size={20} />
                  </span>
                  <h3 className="text-lg font-semibold">Languages</h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-center justify-between">
                      <span className="font-medium">{l.name}</span>
                      <span className="text-xs text-[var(--muted)]">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass card-hover rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-[var(--accent-2)]">
                    <GraduationCap size={20} />
                  </span>
                  <h3 className="text-lg font-semibold">Foundation</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  Mechanical Engineering graduate turned SAP consultant — combining
                  a hands-on engineering mindset with enterprise software and AI.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
