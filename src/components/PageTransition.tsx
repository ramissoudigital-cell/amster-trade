import { BrandLogoBadge } from './Icons'

export type TransitionPhase = 'idle' | 'entering' | 'holding' | 'exiting'

export function PageTransition({
  phase,
  label,
}: {
  phase: TransitionPhase
  label: string
}) {
  if (phase === 'idle') return null

  const curtainStateClass =
    phase === 'entering'
      ? 'page-curtain-enter'
      : phase === 'holding'
        ? 'page-curtain-hold'
        : 'page-curtain-exit'

  const accentStateClass =
    phase === 'entering'
      ? 'page-curtain-accent-enter'
      : phase === 'holding'
        ? 'page-curtain-hold'
        : 'page-curtain-accent-exit'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {/* Leading Sky-Blue Accent Ribbon */}
      <div
        className={`absolute inset-0 bg-linear-to-r from-[#0284c7] via-[#38bdf8] to-[#bae6fd] will-change-transform ${accentStateClass}`}
      />

      {/* Main Architectural Ink Curtain */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center bg-[#070b14] px-6 text-white shadow-[0_0_80px_rgba(3,7,18,0.75)] will-change-transform ${curtainStateClass}`}
      >
        {/* Subtle Radial Sky Glow */}
        <div
          className="pointer-events-none absolute h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
        />

        {/* Centered Brand & Destination Label */}
        <div
          className={`relative flex flex-col items-center gap-3 text-center transition-all duration-200 ${
            phase === 'exiting' ? ' -translate-y-3 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          <div className="inline-flex items-center gap-2.5">
            <BrandLogoBadge size="md" />
            <span className="text-sm font-bold tracking-[-0.02em] text-white/90">AMSter-Trade</span>
          </div>

          <div className="inline-flex max-w-[85vw] items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-1.5 backdrop-blur-md">
            <span className="size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(56,189,248,0.95)]" />
            <span className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-accent-soft">
              {label}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
