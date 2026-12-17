import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS = {
  cpu: Cpu,
  code: Code2,
  database: Database,
  globe: Globe,
  layers: Layers,
  wrench: Wrench,
} as const;

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-24 sm:py-28">
      <div className="section-divider mx-auto mb-24 h-px max-w-6xl" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="skills-heading"
          index="02"
          eyebrow="Technical Skills"
          title="Technologies & Foundations"
          description="Core computer science fundamentals, programming languages, frameworks, and development tools used across my academic and personal projects."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-[#111114]/85 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/30 hover:bg-[#141419]">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-indigo-400 transition-colors group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-semibold text-zinc-100">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-600">
                      0{idx + 1}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2" role="list">
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-lg border border-white/[0.08] bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors group-hover:border-white/[0.13] group-hover:text-white">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
