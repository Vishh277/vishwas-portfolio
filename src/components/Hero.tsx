"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Mail, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";

function RotatingTagline({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-block h-[1.4em] overflow-hidden align-bottom">
      <motion.span
        key={index}
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-text font-semibold"
      >
        {words[index]}
      </motion.span>
    </span>
  );
}

const quickFacts = [
  { label: "Location", value: profile.location },
  { label: "Focus", value: "SAP PP / PM · Deep Learning" },
  { label: "Experience", value: "2.8+ years" },
  { label: "Status", value: "Open to opportunities" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: intro */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-4 py-1.5 text-xs text-[var(--muted)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            Available for SAP &amp; AI roles
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-sm font-medium uppercase tracking-[0.25em] text-[var(--muted)]"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-2 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {profile.firstName} <span className="gradient-text">B</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-2xl font-medium sm:text-3xl"
          >
            <RotatingTagline words={profile.taglineWords} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
          >
            {profile.headline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-3)] via-[var(--accent)] to-[var(--accent-2)] px-6 py-3 text-sm font-semibold text-[#0e0e12] transition hover:opacity-90"
            >
              <Mail size={16} />
              Get in touch
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Right: profile card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="glass glow-ring rounded-[2rem] p-7 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-3)] via-[var(--accent)] to-[var(--accent-2)] text-2xl font-bold text-[#0e0e12]">
                VB
              </div>
              <div>
                <h2 className="text-xl font-bold">{profile.name}</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">{profile.role}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                  <MapPin size={12} className="text-[var(--accent-3)]" />
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="my-6 h-px w-full bg-[var(--border)]" />

            <dl className="space-y-3">
              {quickFacts.map((f) => (
                <div
                  key={f.label}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <dt className="text-[var(--muted)]">{f.label}</dt>
                  <dd className="text-right font-medium text-[var(--text)]">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-[var(--border)] bg-white/[0.02] px-4 py-4"
                >
                  <div className="gradient-text text-2xl font-bold">
                    {s.value}
                    {s.suffix}
                  </div>
                  <div className="mt-1 text-[11px] leading-tight text-[var(--muted)]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#experience"
              className="group mt-6 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-white/[0.02] px-5 py-3.5 text-sm font-medium transition hover:bg-white/5"
            >
              View my experience
              <ArrowUpRight
                size={18}
                className="text-[var(--accent-3)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
