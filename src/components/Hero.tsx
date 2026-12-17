import { motion } from 'motion/react';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Sparkles,
} from 'lucide-react';
import { HERO_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { HeroCodeShowcase } from './HeroCodeShowcase';

const POSITIONING_PILLARS = [
  'Software Development',
  'Full-Stack Web',
  'AI & Machine Learning',
  'Cloud Computing',
];

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12rem] left-1/2 -z-10 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-indigo-600/12 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{HERO_CONTENT.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {HERO_CONTENT.heading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-zinc-300 sm:text-3xl lg:text-[2rem] lg:leading-[1.2]"
            >
              Building Digital Experiences{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                Through Code.
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {HERO_CONTENT.description}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(99,102,241,0.75)] transition-all hover:bg-indigo-400 active:scale-[0.98]"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-100 transition-all hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2.5 sm:pl-1">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-3.5 py-3 text-sm font-medium text-zinc-300 transition-all hover:border-white/20 hover:bg-zinc-800/80 hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-3.5 py-3 text-sm font-medium text-zinc-300 transition-all hover:border-white/20 hover:bg-zinc-800/80 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </motion.div>

            {/* Subtle Positioning Pillars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-6"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <Sparkles className="h-3 w-3 text-indigo-400" aria-hidden="true" />
                <span>Interests</span>
              </span>
              {POSITIONING_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="text-xs font-medium text-zinc-400"
                >
                  {pillar}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Technical Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroCodeShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
