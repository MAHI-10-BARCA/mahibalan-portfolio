import {
  Activity,
  Binary,
  Gamepad2,
  Lock,
  Radio,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import type { ProjectVisualType } from '../types/portfolio';

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  switch (type) {
    case 'hospital':
      return (
        <div
          aria-hidden="true"
          className="relative h-52 w-full overflow-hidden border-b border-white/[0.07] bg-[#0D1114] p-5"
        >
          <div className="pointer-events-none absolute -top-16 -right-12 h-44 w-44 rounded-full bg-emerald-500/12 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                <Activity className="h-3.5 w-3.5" />
                <span>REST API · Spring Security</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">MySQL Schema</span>
            </div>

            {/* Structured Clinical Architecture Diagram */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: 'Patients', endpoint: '/api/patients' },
                { label: 'Doctors', endpoint: '/api/doctors' },
                { label: 'Appointments', endpoint: '/api/bookings' },
                { label: 'Prescriptions', endpoint: '/api/rx' },
              ].map((module) => (
                <div
                  key={module.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 backdrop-blur-sm transition-colors group-hover:border-emerald-500/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-100">
                      {module.label}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-zinc-500">
                    {module.endpoint}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'partyhub':
      return (
        <div
          aria-hidden="true"
          className="relative h-52 w-full overflow-hidden border-b border-white/[0.07] bg-[#0F0E17] p-5"
        >
          <div className="pointer-events-none absolute -top-16 -left-10 h-44 w-44 rounded-full bg-indigo-500/16 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/12 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                <Radio className="h-3.5 w-3.5" />
                <span>Socket.IO · Live Rooms</span>
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Users className="h-3.5 w-3.5 text-indigo-400" />
                <span>Multiplayer Lobby</span>
              </div>
            </div>

            {/* Game Mode Selector Graphic */}
            <div className="rounded-xl border border-white/[0.08] bg-black/35 p-3">
              <div className="mb-2.5 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                  <Gamepad2 className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Interactive Game Modes</span>
                </span>
                <span className="font-mono text-[10px] text-indigo-300/80">
                  ws://room-sync
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Ludo', 'UNO', 'Chess', 'Quiz', 'Draw & Guess'].map((game) => (
                  <span
                    key={game}
                    className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-zinc-100 transition-colors group-hover:border-indigo-400/35"
                  >
                    {game}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'penalty':
      return (
        <div
          aria-hidden="true"
          className="relative h-52 w-full overflow-hidden border-b border-white/[0.07] bg-[#11110E] p-5"
        >
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-44 rounded-full bg-amber-500/12 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                <Target className="h-3.5 w-3.5" />
                <span>Scikit-learn · ML Pipeline</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">Goal-Zone Analysis</span>
            </div>

            {/* Abstract Tactical Penalty Goal Grid */}
            <div className="rounded-xl border border-white/[0.08] bg-black/35 p-3">
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { zone: 'Top Left', active: false },
                  { zone: 'Top Center', active: false },
                  { zone: 'Top Right', active: true },
                  { zone: 'Low Left', active: true },
                  { zone: 'Center', active: false },
                  { zone: 'Low Right', active: false },
                ].map((cell) => (
                  <div
                    key={cell.zone}
                    className={`flex h-10 items-center justify-center rounded-lg border font-mono text-[10px] transition-colors ${
                      cell.active
                        ? 'border-amber-400/35 bg-amber-500/12 text-amber-200'
                        : 'border-white/[0.06] bg-white/[0.02] text-zinc-500'
                    }`}
                  >
                    {cell.zone}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'steganography':
      return (
        <div
          aria-hidden="true"
          className="relative h-52 w-full overflow-hidden border-b border-white/[0.07] bg-[#0B1116] p-5"
        >
          <div className="pointer-events-none absolute -top-14 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-cyan-500/12 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>AES-256-GCM · LSB</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">FastAPI Engine</span>
            </div>

            {/* Cryptographic Embedding Flow */}
            <div className="grid grid-cols-3 items-center gap-2">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 text-center">
                <Lock className="mx-auto h-4 w-4 text-cyan-400" />
                <p className="mt-1.5 text-[11px] font-semibold text-zinc-100">Encrypt</p>
                <p className="font-mono text-[9.5px] text-zinc-500">AES-256-GCM</p>
              </div>
              <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.07] p-2.5 text-center">
                <Binary className="mx-auto h-4 w-4 text-cyan-300" />
                <p className="mt-1.5 text-[11px] font-semibold text-zinc-100">Embed</p>
                <p className="font-mono text-[9.5px] text-cyan-200/70">LSB Bit-Plane</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 text-center">
                <ShieldCheck className="mx-auto h-4 w-4 text-emerald-400" />
                <p className="mt-1.5 text-[11px] font-semibold text-zinc-100">Verify</p>
                <p className="font-mono text-[9.5px] text-zinc-500">Quality Check</p>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
