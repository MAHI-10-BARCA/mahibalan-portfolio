import { useState } from 'react';
import {
  Award,
  Brain,
  Check,
  Cloud,
  Code2,
  Copy,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  UserCheck,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  FOCUS_AREAS,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const FOCUS_ICONS = {
  code: Code2,
  layers: Layers,
  brain: Brain,
  cloud: Cloud,
} as const;

export function About() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-28">
      <div className="section-divider mx-auto mb-24 h-px max-w-6xl" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="about-heading"
          index="01"
          eyebrow="About"
          title={ABOUT_CONTENT.heading}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative & Engineering Focus Areas */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal delay={0.05} className="space-y-5">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-zinc-300 sm:text-[1.0625rem] sm:leading-8"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.12}>
              <div className="grid gap-4 sm:grid-cols-2">
                {FOCUS_AREAS.map((area) => {
                  const Icon = FOCUS_ICONS[area.icon];
                  return (
                    <div
                      key={area.title}
                      className="group rounded-2xl border border-white/[0.07] bg-[#111114]/80 p-5 transition-all duration-300 hover:border-indigo-500/30 hover:bg-[#141419]"
                    >
                      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-indigo-400 transition-colors group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-zinc-100">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {area.summary}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right Profile & Academic Dossier Card */}
          <Reveal delay={0.18} className="lg:col-span-5">
            <aside
              aria-label="Education and profile summary"
              className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111115] p-6 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.85)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl"
              />

              {/* Identity Row */}
              <div className="relative flex items-center gap-4 border-b border-white/[0.07] pb-6">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-zinc-900">
                  <img
                    src={PERSONAL_INFO.profileImagePath}
                    alt={PERSONAL_INFO.name}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-full w-full object-cover object-top brightness-95 contrast-105"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-zinc-50">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                    {PERSONAL_INFO.role}
                  </p>
                </div>
              </div>

              {/* Structured Academic Metadata */}
              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-indigo-400">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Education
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-100">
                      {PERSONAL_INFO.education.institution}
                    </dd>
                    <dd className="text-xs text-zinc-400">
                      {PERSONAL_INFO.education.university} · {PERSONAL_INFO.education.period}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-cyan-400">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Degree
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-100">
                      {PERSONAL_INFO.education.degree}
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-display text-xl font-bold text-zinc-50">
                      {PERSONAL_INFO.education.cgpa}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                    <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      <UserCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span>Status</span>
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-zinc-100">
                      {PERSONAL_INFO.education.status}
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1 text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
              </dl>

              {/* Quick Actions */}
              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/[0.07] pt-5">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFileName}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10"
                >
                  <Download className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
