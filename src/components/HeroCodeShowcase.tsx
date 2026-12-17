import { useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, Code2, Cpu, FileCode2, FileJson, Terminal } from 'lucide-react';

type TabKey = 'engineer' | 'architecture' | 'stack';

interface TabConfig {
  id: TabKey;
  label: string;
  icon: typeof FileCode2;
}

const TABS: TabConfig[] = [
  { id: 'engineer', label: 'engineer.ts', icon: FileCode2 },
  { id: 'architecture', label: 'focus.json', icon: FileJson },
  { id: 'stack', label: 'stack.sh', icon: Terminal },
];

export function HeroCodeShowcase() {
  const [activeTab, setActiveTab] = useState<TabKey>('engineer');

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Subtle ambient glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/15 via-transparent to-cyan-400/10 blur-2xl"
      />

      {/* Floating technical pills */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="pointer-events-none absolute -top-4 right-5 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-[#121217]/95 px-3.5 py-1.5 text-xs font-medium text-zinc-200 shadow-lg backdrop-blur-md sm:flex"
      >
        <Cpu className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
        <span>AI &amp; Machine Learning</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="pointer-events-none absolute -bottom-4 left-6 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-[#121217]/95 px-3.5 py-1.5 text-xs font-medium text-zinc-200 shadow-lg backdrop-blur-md sm:flex"
      >
        <Cloud className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
        <span>Full-Stack &amp; Cloud Systems</span>
      </motion.div>

      {/* Main IDE Surface */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111115]/95 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="font-mono text-[11px] text-zinc-500">
            mahibalan-portfolio / workspace
          </span>
          <Code2 className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
        </div>

        {/* Interactive File Tabs */}
        <div
          role="tablist"
          aria-label="Developer profile views"
          className="flex border-b border-white/[0.06] bg-black/25 px-2 pt-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1.5 rounded-t-lg px-3 py-2 font-mono text-xs transition-colors ${
                  isSelected
                    ? 'bg-[#111115] text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isSelected ? 'text-indigo-400' : 'text-zinc-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] rounded-full bg-indigo-500"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Code Body */}
        <div className="min-h-[296px] p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
          {activeTab === 'engineer' && (
            <pre className="overflow-x-auto text-zinc-300">
              <code>
                <CodeLine num={1}>
                  <span className="text-indigo-400">const</span>{' '}
                  <span className="text-zinc-100">developer</span>{' '}
                  <span className="text-zinc-500">=</span>{' '}
                  <span className="text-zinc-400">{'{'}</span>
                </CodeLine>
                <CodeLine num={2}>
                  {'  '}
                  <span className="text-cyan-300">name</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;Mahibalan G&apos;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={3}>
                  {'  '}
                  <span className="text-cyan-300">degree</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;B.Tech IT&apos;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={4}>
                  {'  '}
                  <span className="text-cyan-300">institution</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;MIT, Anna University&apos;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={5}>
                  {'  '}
                  <span className="text-cyan-300">focus</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-zinc-400">[</span>
                </CodeLine>
                <CodeLine num={6}>
                  {'    '}
                  <span className="text-emerald-300">&apos;Full-Stack Engineering&apos;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={7}>
                  {'    '}
                  <span className="text-emerald-300">&apos;AI &amp; Machine Learning&apos;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={8}>
                  {'    '}
                  <span className="text-emerald-300">&apos;Cloud Computing&apos;</span>
                </CodeLine>
                <CodeLine num={9}>
                  {'  '}
                  <span className="text-zinc-400">]</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={10}>
                  {'  '}
                  <span className="text-cyan-300">mindset</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;Learn by building&apos;</span>
                </CodeLine>
                <CodeLine num={11}>
                  <span className="text-zinc-400">{'}'}</span>{' '}
                  <span className="text-indigo-400">as const</span>
                  <span className="text-zinc-500">;</span>
                </CodeLine>
              </code>
            </pre>
          )}

          {activeTab === 'architecture' && (
            <pre className="overflow-x-auto text-zinc-300">
              <code>
                <CodeLine num={1}>
                  <span className="text-zinc-400">{'{'}</span>
                </CodeLine>
                <CodeLine num={2}>
                  {'  '}
                  <span className="text-indigo-300">&quot;systemsBuilt&quot;</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-zinc-400">[</span>
                </CodeLine>
                <CodeLine num={3}>
                  {'    '}
                  <span className="text-emerald-300">&quot;Hospital Management System&quot;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={4}>
                  {'    '}
                  <span className="text-emerald-300">&quot;PartyHub Real-Time Platform&quot;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={5}>
                  {'    '}
                  <span className="text-emerald-300">&quot;Penalty Kick ML Predictor&quot;</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={6}>
                  {'    '}
                  <span className="text-emerald-300">&quot;Secure Image Steganography&quot;</span>
                </CodeLine>
                <CodeLine num={7}>
                  {'  '}
                  <span className="text-zinc-400">]</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={8}>
                  {'  '}
                  <span className="text-indigo-300">&quot;foundations&quot;</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-zinc-400">[</span>
                  <span className="text-cyan-300">&quot;DSA&quot;</span>
                  <span className="text-zinc-500">, </span>
                  <span className="text-cyan-300">&quot;OOP&quot;</span>
                  <span className="text-zinc-500">, </span>
                  <span className="text-cyan-300">&quot;DBMS&quot;</span>
                  <span className="text-zinc-400">]</span>
                  <span className="text-zinc-500">,</span>
                </CodeLine>
                <CodeLine num={9}>
                  {'  '}
                  <span className="text-indigo-300">&quot;location&quot;</span>
                  <span className="text-zinc-500">:</span>{' '}
                  <span className="text-emerald-300">&quot;Chennai, India&quot;</span>
                </CodeLine>
                <CodeLine num={10}>
                  <span className="text-zinc-400">{'}'}</span>
                </CodeLine>
              </code>
            </pre>
          )}

          {activeTab === 'stack' && (
            <div className="space-y-3 text-zinc-300">
              <div className="flex items-center gap-2 text-zinc-400">
                <span className="text-indigo-400">$</span>
                <span className="text-zinc-100">stack --inspect --all</span>
              </div>
              <div className="space-y-2 border-l border-white/10 pl-3.5 text-xs leading-5">
                <div>
                  <span className="text-cyan-400">languages</span>
                  <span className="text-zinc-500"> → </span>
                  <span className="text-zinc-200">C, C++, Python, Java, Solidity</span>
                </div>
                <div>
                  <span className="text-cyan-400">web &amp; api</span>
                  <span className="text-zinc-500"> → </span>
                  <span className="text-zinc-200">React, Node.js, Spring Boot, FastAPI</span>
                </div>
                <div>
                  <span className="text-cyan-400">databases</span>
                  <span className="text-zinc-500"> → </span>
                  <span className="text-zinc-200">MySQL, MongoDB</span>
                </div>
                <div>
                  <span className="text-cyan-400">tooling</span>
                  <span className="text-zinc-500"> → </span>
                  <span className="text-zinc-200">Git, Docker, Jenkins, Postman</span>
                </div>
              </div>
              <div className="pt-2 text-xs text-emerald-400/90">
                ✓ Ready to build practical, scalable software.
              </div>
            </div>
          )}
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.015] px-4 py-2 font-mono text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>TypeScript · Strict</span>
          </span>
          <span>UTF-8</span>
        </div>
      </div>
    </div>
  );
}

function CodeLine({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <div className="flex">
      <span
        aria-hidden="true"
        className="w-7 shrink-0 select-none text-right pr-3 text-zinc-600"
      >
        {num}
      </span>
      <span className="whitespace-pre">{children}</span>
    </div>
  );
}
