import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  index,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  index?: string;
}) {
  return (
    <Reveal className="mb-14">
      <div className="flex items-center gap-4">
        {index && (
          <span className="text-sm font-semibold tracking-widest text-[var(--accent-3)]">
            {index}
          </span>
        )}
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
          {eyebrow}
        </span>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>
      <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-[var(--muted)]">{subtitle}</p>
      )}
    </Reveal>
  );
}
