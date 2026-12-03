import { useCallback, useEffect, useRef, useState } from 'react'
import { canHover, createSpring, type SpringInstance } from '../lib/spring'
import { HeroScene3D } from '../three/HeroScene3D'
import { ArrowRightIcon, CandlesIcon, CircleDotIcon, StarIcon } from './Icons'
import { Eyebrow, GooglePlayButton, LineReveal, PillButton, Reveal } from './Primitives'

const HERO_SLIDES = [
  {
    badge: '34 STYLES',
    caption: 'TERMINAL PRO • 9 TIMEFRAMES',
    title: 'SMC, SuperTrend AI, Footprint, CVD & 2–8 vues.',
  },
  {
    badge: '10 000 $',
    caption: 'PORTEFEUILLE DÉMO RECHARGEABLE',
    title: 'Long / Short 0x–100x, TP/SL auto & export CSV/JSON.',
  },
  {
    badge: '10 OUTILS IA',
    caption: 'SUITE QUANT & BACKTESTING',
    title: 'Signaux IA, Heatmap Liquidation, Dark Pool & What-If.',
  },
  {
    badge: 'JARDEL 3D',
    caption: 'COMPAGNON VOCAL & GUIDES 60 FPS',
    title: 'Encyclopédie omnisciente, voix & main 3D animée.',
  },
  {
    badge: 'CARTE 3D',
    caption: 'MA AMSTER-CARTE & SÉCURITÉ PIN',
    title: 'Carte holographique évolutive, PIN & biométrie.',
  },
] as const

const SIMULATED_INDICES = [
  'BTC/USD',
  'ETH/USD',
  'EUR/USD',
  'Actions',
  'Or (XAU)',
  'Pétrole',
  'S&P 500',
] as const

function NavCircleButton({
  direction,
  label,
  onClick,
}: {
  direction: 'prev' | 'next'
  label: string
  onClick: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const spRef = useRef<SpringInstance<{ scale: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ scale: 1 }, { tension: 350, friction: 20 }, (v) => {
      if (ref.current) ref.current.style.transform = `scale(${v.scale})`
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => canHover() && spRef.current?.set({ scale: 1.08 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ scale: 1 })}
      className="grid size-8 place-items-center rounded-full border border-[#dbe8f4] bg-white text-xs text-[#111111] transition-colors hover:border-accent will-change-transform sm:size-7.5"
    >
      <ArrowRightIcon className={direction === 'prev' ? 'rotate-180' : ''} />
    </button>
  )
}

function SimulatedIndexChip({ label, onSelect }: { label: string; onSelect: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const spRef = useRef<SpringInstance<{ y: number; opacity: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ y: 0, opacity: 0.72 }, { tension: 350, friction: 22 }, (v) => {
      if (!ref.current) return
      ref.current.style.transform = `translateY(${v.y}px)`
      ref.current.style.opacity = String(v.opacity)
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  return (
    <li>
      <button
        ref={ref}
        type="button"
        onClick={onSelect}
        onMouseEnter={() => canHover() && spRef.current?.set({ y: -2, opacity: 1 })}
        onMouseLeave={() => canHover() && spRef.current?.set({ y: 0, opacity: 0.72 })}
        className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap text-[#111111] will-change-[transform,opacity]"
      >
        <CircleDotIcon className="text-sm text-accent-deep" />
        {label}
      </button>
    </li>
  )
}

function HeroSimulatorCarousel() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const slideRef = useRef<HTMLDivElement>(null)
  const slideSpring = useRef<SpringInstance<{ opacity: number; y: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ opacity: 1, y: 0 }, { tension: 300, friction: 28 }, (v) => {
      if (!slideRef.current) return
      slideRef.current.style.opacity = String(Math.max(0, Math.min(1, v.opacity)))
      slideRef.current.style.transform = `translateY(${v.y}px)`
    })
    slideSpring.current = sp
    return () => sp.stop()
  }, [])

  const stepSlide = useCallback((delta: number) => {
    setIdx((prev) => {
      const next = (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length
      if (slideSpring.current && slideRef.current) {
        slideRef.current.style.opacity = '0'
        slideRef.current.style.transform = 'translateY(10px)'
        slideSpring.current.stop()
        const sp = createSpring({ opacity: 0, y: 10 }, { tension: 300, friction: 28 }, (v) => {
          if (!slideRef.current) return
          slideRef.current.style.opacity = String(Math.max(0, Math.min(1, v.opacity)))
          slideRef.current.style.transform = `translateY(${v.y}px)`
        })
        slideSpring.current = sp
        sp.set({ opacity: 1, y: 0 })
      }
      return next
    })
  }, [])

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => stepSlide(1), 5500)
    return () => window.clearInterval(id)
  }, [paused, stepSlide])

  const slide = HERO_SLIDES[idx]

  return (
    <div
      role="region"
      aria-label="Aperçu du simulateur de trading"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="flex w-full max-w-full items-stretch gap-2 rounded-[1.25rem] border border-white/90 bg-white/86 p-2 shadow-[0_12px_36px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:max-w-[24.5rem]"
    >
      <div
        aria-hidden="true"
        className="flex w-20 shrink-0 flex-col items-center justify-center gap-1.5 rounded-[0.9rem] bg-ink text-accent sm:w-23"
      >
        <CandlesIcon className="text-2xl" />
        <span className="rounded-full bg-accent/16 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.04em] text-[#7dd3fc]">
          {slide.badge}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5 rounded-[0.9rem] bg-[#f2f7fc]/90 p-3">
        <div
          ref={slideRef}
          onClick={() => stepSlide(1)}
          aria-live="polite"
          className="cursor-pointer will-change-[transform,opacity]"
        >
          <span className="block text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#0284c7]">
            {slide.caption}
          </span>
          <span className="mt-0.5 block text-xs font-semibold leading-snug text-[#111111] sm:text-sm">
            {slide.title}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {HERO_SLIDES.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === idx ? 'w-4 bg-accent-deep' : 'w-1.5 bg-[#111111]/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <NavCircleButton direction="prev" label="Simulation précédente" onClick={() => stepSlide(-1)} />
            <NavCircleButton direction="next" label="Simulation suivante" onClick={() => stepSlide(1)} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function Hero({
  ready,
  active,
  onNavigateSection,
}: {
  ready: boolean
  active: boolean
  onNavigateSection: (id: string) => void
}) {
  const heroRef = useRef<HTMLElement>(null)

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-cyclorama relative flex min-h-svh w-full flex-col justify-between overflow-hidden rounded-b-[1.5rem] pt-20 pb-5 sm:rounded-b-card sm:pt-28 sm:pb-7"
    >
      {/* Subtle Studio Cyclorama Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.45),transparent_55%)]"
      />

      {/* Giant Translucent Watermark (z-1 behind 3D canvas z-2) */}
      <Reveal
        ready={ready}
        scrollTrigger={false}
        y={20}
        toOpacity={0.38}
        tension={120}
        friction={30}
        delay={300}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-14 z-[1] text-center font-bold leading-none tracking-[-0.03em] whitespace-nowrap text-watermark text-white sm:bottom-10"
      >
        AMSTER-TRADE
      </Reveal>

      {/* Foreground Content + Responsive 3D Stage (dedicated mobile stage <1024px, full centered stage >=1024px) */}
      <div className="shell relative z-[3] my-auto grid grid-cols-1 items-center gap-5 px-4 py-4 sm:gap-8 sm:px-8 sm:py-8 lg:static lg:grid-cols-12 lg:gap-6">
        {/* Left Column */}
        <div className="relative z-[3] order-1 flex flex-col items-start gap-4 sm:gap-6 lg:order-none lg:col-span-6 xl:col-span-5">
          <Reveal ready={ready} scrollTrigger={false} y={10} delay={200}>
            <Eyebrow live>Simulateur de Trading · 100 % Virtuel &amp; Éducatif</Eyebrow>
          </Reveal>

          <LineReveal
            as="h1"
            ready={ready}
            scrollTrigger={false}
            delay={250}
            stagger={120}
            text="Simulez vite, apprenez juste, sans aucun risque."
            lines={['Simulez vite,', 'apprenez juste,', 'sans aucun risque.']}
            className="text-[2.15rem] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-[clamp(2.75rem,4.4vw,4.5rem)]"
          />

          <Reveal ready={ready} scrollTrigger={false} y={12} delay={650}>
            <div className="flex flex-wrap items-center gap-2">
              <span aria-label="Note de 4.9 sur 5" className="inline-flex items-center gap-1 text-sm text-accent-deep">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
              </span>
              <span className="text-xs font-medium text-[#111111]/70 sm:text-sm">
                4.9/5 • +250 000 apprenants sur le simulateur
              </span>
            </div>
          </Reveal>

          <Reveal ready={ready} scrollTrigger={false} y={12} delay={750} className="w-full sm:w-auto">
            <div className="flex flex-wrap items-center gap-3">
              <GooglePlayButton />
              <PillButton variant="heroOutline" onClick={() => onNavigateSection('markets')}>
                Marchés simulés
              </PillButton>
            </div>
          </Reveal>
        </div>

        {/* Centered 3D Sculpture: Enlarged full-width stage on mobile/tablet, full-bleed center overlay on desktop */}
        <div className="order-2 -mx-4 w-[calc(100%+2rem)] sm:mx-0 sm:w-full lg:order-none lg:contents">
          <HeroScene3D ready={ready} active={active} heroRef={heroRef} />
        </div>

        {/* Right Column */}
        <div className="relative z-[3] order-3 flex flex-col items-start justify-between gap-6 sm:gap-10 lg:order-none lg:col-span-6 lg:items-end lg:gap-12 xl:col-span-4 xl:col-start-9">
          <Reveal
            ready={ready}
            scrollTrigger={false}
            y={16}
            scale={0.96}
            tension={200}
            friction={24}
            delay={400}
            className="w-full lg:flex lg:justify-end"
          >
            <HeroSimulatorCarousel />
          </Reveal>

          <Reveal
            ready={ready}
            scrollTrigger={false}
            y={14}
            tension={200}
            friction={24}
            delay={550}
            className="flex w-full flex-col items-start gap-2.5 lg:w-auto lg:items-end"
          >
            <p className="text-xs font-medium text-[#111111]/55">
              Crypto WebSocket • Forex • Actions • Matières premières (Simulés)
            </p>
            <ul className="grid w-full grid-cols-3 gap-x-3 gap-y-2 sm:flex sm:max-w-[23rem] sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2.5 lg:justify-end">
              {SIMULATED_INDICES.map((item) => (
                <SimulatedIndexChip key={item} label={item} onSelect={() => onNavigateSection('markets')} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <Reveal ready={ready} scrollTrigger={false} y={0} delay={900} className="relative z-[3] mt-4 lg:mt-0">
        <div className="shell flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/10 px-4 pt-3.5 text-[11px] font-medium text-[#111111]/65 sm:px-8 sm:pt-4 sm:text-xs">
          <span>Simulateur 100 % virtuel</span>
          <span className="hidden md:inline">Aucun courtier (No Broker) • Aucun argent réel</span>
          <button
            type="button"
            onClick={() => onNavigateSection('about')}
            className="inline-flex items-center gap-1 transition-colors hover:text-[#111111]"
          >
            <span>
              Découvrir <span className="hidden sm:inline">le simulateur </span>
            </span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </Reveal>
    </section>
  )
}
