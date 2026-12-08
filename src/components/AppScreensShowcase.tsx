import { useState } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons'
import { AI_APP_SCREENS, CORE_APP_SCREENS, PhoneFrame, TERMINAL_APP_SCREENS } from './PhoneFrame'
import { Eyebrow, LineReveal, PillButton, Reveal } from './Primitives'

type ShowcaseDeck = 'terminal' | 'core' | 'ai'

export function AppScreensShowcase({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  // Default to the dynamic Terminal & Multi-Actifs deck in the lower-page studio spotlight
  const [deck, setDeck] = useState<ShowcaseDeck>('terminal')
  const [activeIdx, setActiveIdx] = useState(0)

  const screens =
    deck === 'core' ? CORE_APP_SCREENS : deck === 'terminal' ? TERMINAL_APP_SCREENS : AI_APP_SCREENS

  const len = screens.length
  const safeIdx = ((activeIdx % len) + len) % len
  const prevIdx = (safeIdx - 1 + len) % len
  const nextIdx = (safeIdx + 1) % len

  const activeScreen = screens[safeIdx]
  const prevScreen = screens[prevIdx]
  const nextScreen = screens[nextIdx]

  const switchDeck = (nextDeck: ShowcaseDeck) => {
    if (nextDeck === deck) return
    setDeck(nextDeck)
    setActiveIdx(0)
  }

  return (
    <section
      id="app-preview"
      aria-label="Galerie interactive 3D des écrans AMSter-Trade"
      className="relative overflow-x-clip bg-linear-to-b from-white via-[#f2f8ff] to-white py-18 sm:py-26 lg:py-32"
    >
      {/* Ambient Studio Sky Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 -z-0 h-[32rem] w-[44rem] -translate-y-1/2 rounded-full bg-linear-to-bl from-[#C8DFFC]/45 via-[#38bdf8]/15 to-transparent blur-3xl"
      />

      <div className="shell relative z-10 grid grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column (5 cols): Editorial Controls, Deck Tabs & Active Screen Selector */}
        <div className="flex flex-col items-start lg:col-span-5">
          <Reveal ready={ready} y={12}>
            <Eyebrow bordered live>
              Atelier Mobile 3D · 12 Captures Réelles
            </Eyebrow>
          </Reveal>

          <LineReveal
            as="h2"
            ready={ready}
            delay={100}
            text="Chaque outil Pro, pensé pour tenir dans la main."
            className="mt-4 max-w-[18ch] text-3xl font-semibold leading-[1.09] tracking-[-0.025em] text-[#111111] sm:text-5xl"
          />

          <Reveal ready={ready} y={12} delay={170}>
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#111111]/68 sm:text-base">
              Basculez entre la navigation principale, le Terminal Graphique Pro et les moteurs IA : cliquez sur un
              téléphone incliné à l&apos;arrière-plan pour le faire glisser au premier plan.
            </p>
          </Reveal>

          {/* 3-Deck Switcher */}
          <Reveal ready={ready} y={14} delay={210} className="mt-6 max-w-full">
            <div className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#d6e7f7] bg-[#edf5fd] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => switchDeck('terminal')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 ${
                  deck === 'terminal'
                    ? 'bg-white text-[#0284c7] shadow-xs'
                    : 'text-[#111111]/65 hover:text-[#111111]'
                }`}
              >
                Terminal &amp; Multi-Actifs
              </button>
              <button
                type="button"
                onClick={() => switchDeck('core')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 ${
                  deck === 'core'
                    ? 'bg-white text-[#0a0a0a] shadow-xs'
                    : 'text-[#111111]/65 hover:text-[#111111]'
                }`}
              >
                Navigation
              </button>
              <button
                type="button"
                onClick={() => switchDeck('ai')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 ${
                  deck === 'ai'
                    ? 'bg-white text-[#0284c7] shadow-xs'
                    : 'text-[#111111]/65 hover:text-[#111111]'
                }`}
              >
                Moteurs IA
              </button>
            </div>
          </Reveal>

          {/* Interactive 5-Item Screen Pills */}
          <Reveal ready={ready} y={14} delay={250} className="mt-4 flex flex-wrap gap-2">
            {screens.map((item, idx) => {
              const active = idx === safeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:px-4 sm:py-2 ${
                    active
                      ? 'bg-ink text-white shadow-[0_8px_20px_rgba(10,10,10,0.18)]'
                      : 'border border-[#d8e8f8] bg-white text-[#111111]/72 hover:border-accent hover:text-[#111111]'
                  }`}
                >
                  {item.tab}
                </button>
              )
            })}
          </Reveal>

          {/* Active Screen Editorial Card */}
          <Reveal ready={ready} y={16} delay={290} className="mt-6 w-full">
            <div className="rounded-2xl border border-[#dceaf8] bg-white/92 p-5 shadow-[0_14px_36px_rgba(15,23,42,0.05)] backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#0284c7]">
                  <span className="size-2 rounded-full bg-accent-deep" />
                  {activeScreen.tab}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Écran précédent"
                    onClick={() => setActiveIdx(prevIdx)}
                    className="grid size-8 place-items-center rounded-full border border-[#dce9f6] bg-[#f7fbff] text-xs text-[#111111] transition hover:border-accent"
                  >
                    <ArrowRightIcon className="rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label="Écran suivant"
                    onClick={() => setActiveIdx(nextIdx)}
                    className="grid size-8 place-items-center rounded-full border border-[#dce9f6] bg-[#f7fbff] text-xs text-[#111111] transition hover:border-accent"
                  >
                    <ArrowRightIcon />
                  </button>
                </div>
              </div>

              <h3 className="mt-2.5 text-lg font-bold tracking-[-0.015em] text-[#0a0a0a] sm:text-xl">
                {activeScreen.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#111111]/68 sm:text-sm">{activeScreen.caption}</p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <PillButton
                  variant="dark"
                  withArrow
                  arrow="up-right"
                  onClick={() => onOpenFeature(activeScreen.slug)}
                >
                  Explorer ce module
                </PillButton>
                <button
                  type="button"
                  onClick={() => onOpenFeature(nextScreen.slug)}
                  className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-[#0284c7] transition hover:text-[#0369a1]"
                >
                  <span>Suivant : {nextScreen.tab}</span>
                  <ArrowUpRightIcon />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column (7 cols): Dynamic 3D Angled & Counter-Floating Trio Collage (Zero Clipping!) */}
        <Reveal
          ready={ready}
          y={32}
          delay={220}
          className="relative flex min-h-[29rem] items-center justify-center py-8 sm:min-h-[36rem] sm:py-10 lg:col-span-7"
        >
          {/* Back-Left Tilted Wing Phone (Click to bring forward) */}
          <div className="absolute left-1/2 z-10 w-[10.25rem] -translate-x-[112%] translate-y-6 opacity-84 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-25 hover:opacity-100 sm:w-[12.5rem] sm:-translate-x-[118%] lg:w-[13.25rem]">
            <PhoneFrame
              src={prevScreen.src}
              alt={`Aperçu ${prevScreen.title}`}
              tilt={-11.5}
              rotateY={16}
              rotateX={4.5}
              float
              floatPhase={0.4}
              parallax={-20}
              onClick={() => setActiveIdx(prevIdx)}
            />
          </div>

          {/* Center-Front Elevated Spotlight Phone (Elegantly Angled in 3D) */}
          <div className="relative z-30 w-[13rem] sm:w-[15.5rem] lg:w-[16.25rem]">
            <PhoneFrame
              src={activeScreen.src}
              alt={`Écran principal — ${activeScreen.title}`}
              elevated
              tilt={-3.5}
              rotateY={-10}
              rotateX={3}
              float
              floatPhase={1.9}
              parallax={14}
              onClick={() => onOpenFeature(activeScreen.slug)}
            />
          </div>

          {/* Back-Right Counter-Tilted Wing Phone (Click to bring forward) */}
          <div className="absolute left-1/2 z-20 w-[10.5rem] translate-x-[14%] -translate-y-4 opacity-88 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-25 hover:opacity-100 sm:w-[12.75rem] sm:translate-x-[20%] lg:w-[13.5rem]">
            <PhoneFrame
              src={nextScreen.src}
              alt={`Aperçu ${nextScreen.title}`}
              tilt={10.5}
              rotateY={-16}
              rotateX={4}
              float
              floatPhase={3.4}
              parallax={-16}
              onClick={() => setActiveIdx(nextIdx)}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
