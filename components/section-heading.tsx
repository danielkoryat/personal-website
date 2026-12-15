import type { LucideIcon } from "lucide-react";

/** Shared heading for every section: icon tile, eyebrow, gradient title, description. */
export function SectionHeading({
  id,
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div data-reveal className="mb-12 text-center sm:mb-16">
      <div className="icon-tile mb-5 size-14">
        <Icon className="size-7" aria-hidden="true" />
      </div>
      <p className="mb-3 font-mono text-xs tracking-[0.2em] text-blue-700 uppercase dark:text-blue-400">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
