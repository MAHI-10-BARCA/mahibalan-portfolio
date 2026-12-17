import { Award, BarChart3, Binary, Cloud } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const CERT_ICONS = {
  cloud: Cloud,
  binary: Binary,
  chart: BarChart3,
} as const;

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="section-divider mx-auto mb-24 h-px max-w-6xl" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="certifications-heading"
          index="04"
          eyebrow="Certifications"
          title="Credentials & Continuous Learning"
          description="Structured certifications strengthening my foundations in cloud engineering, algorithms, and data science."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.icon];
            return (
              <Reveal key={cert.id} delay={idx * 0.08}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/35 hover:bg-[#141419]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-indigo-500/8 blur-2xl transition-opacity group-hover:opacity-100"
                  />

                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-indigo-400 transition-colors group-hover:border-indigo-500/35 group-hover:bg-indigo-500/12">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <Award
                        className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-indigo-400/80"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-zinc-100 group-hover:text-white">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <p className="text-sm font-medium text-indigo-300/90">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500">
                      {cert.domain}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
