import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Lock } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const ACCENT_RING: Record<string, string> = {
  emerald: 'hover:border-emerald-500/35',
  indigo: 'hover:border-indigo-500/35',
  amber: 'hover:border-amber-500/35',
  cyan: 'hover:border-cyan-500/35',
};

const ACCENT_CHECK: Record<string, string> = {
  emerald: 'text-emerald-400',
  indigo: 'text-indigo-400',
  amber: 'text-amber-400',
  cyan: 'text-cyan-400',
};

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 sm:py-28">
      <div className="section-divider mx-auto mb-24 h-px max-w-6xl" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="projects-heading"
            index="03"
            eyebrow="Featured Projects"
            title="Selected Engineering Work"
            description="Practical applications spanning full-stack enterprise workflows, real-time multiplayer systems, machine learning prediction, and applied cryptography."
          />
          <Reveal delay={0.1} className="mb-12 md:mb-16">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>All Repositories</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]/90 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] ${ACCENT_RING[project.accentColor]}`}
              >
                {/* Bespoke Architectural Preview */}
                <ProjectVisual type={project.visualType} />

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {project.subtitle}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-600">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-zinc-50 transition-colors group-hover:text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[0.9375rem]">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mt-5">
                    <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Key Highlights
                    </h4>
                    <ul
                      className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2"
                      role="list"
                    >
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-zinc-300"
                        >
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 ${ACCENT_CHECK[project.accentColor]}`}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Badges */}
                  <ul
                    className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5"
                    aria-label={`${project.title} technologies`}
                    role="list"
                  >
                    {project.technologies.map((tech) => (
                      <li key={tech}>
                        <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-300">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions Footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-100 transition-all hover:border-indigo-500/40 hover:bg-indigo-500/12 hover:text-white"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>View Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={project.githubFallbackProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-all hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub Profile</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Repo not public yet</span>
                        </span>
                      </div>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-400"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
