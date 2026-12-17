import { Reveal } from './Reveal';

interface SectionHeaderProps {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  id,
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 md:mb-16 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-indigo-400">
        <span className="text-zinc-500">{index}</span>
        <span className="h-px w-6 bg-indigo-500/50" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
