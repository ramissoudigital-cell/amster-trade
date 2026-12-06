import { useState } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { ArrowRightIcon } from './Icons'
import { AI_APP_SCREENS, CORE_APP_SCREENS, PhoneFrame, TERMINAL_APP_SCREENS } from './PhoneFrame'
import { Eyebrow, LineReveal, PillButton, Reveal } from './Primitives'

type ShowcaseDeck = 'core' | 'terminal' | 'ai'

export function AppScreensShowcase({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  const [deck, setDeck] = useState<ShowcaseDeck>('core')
  // Default spotlight on the central phone (index 2)
  const [activeIdx, setActiveIdx] = useState(2)

  const screens =
    deck === 'core' ? CORE_APP_SCREENS : deck === 'terminal' ? TERMINAL_APP_SCREENS : AI_APP_SCREENS
  const activeScreen = screens[activeIdx] ?? screens[0]

  const switchDeck = (nextDeck: ShowcaseDeck) => {
    if (nextDeck === deck) return
    setDeck(nextDeck)
    setActiveIdx(nextDeck === 'terminal' ? 0 : 2)
  }

  const stepScreen = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + screens.length) % screens.length)
  }

  return (
    <section
      id="app-preview"
      aria-label="Aperçu des écrans officiels de l'application AMSter-Trade"
      className="relative overflow-hidden bg-linear-to-b from-white via-[#f4f9ff] to-white py-16 sm:py-24 lg:py-30"
    >
      {/* Soft Ambient Sky Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[28rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8DFFC]/35 blur-3xl"
      />

      <div className="shell relative z-10 px-4 sm:px-8">
        {/* Section Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal ready={ready} y={12}>
            <Eyebrow bordered live>
              Interface Mobile Officielle · 12 Captures Réelles
            </Eyebrow>
          </Reveal>

          <LineReveal
            as="h2"
            ready={ready}
            delay={100}
            text="Découvrez l'application AMSter-Trade de l'intérieur."
            className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111] sm:text-5xl"
          />

          <Reveal ready={ready} y={12} delay={180}>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#111111]/68 sm:text-base">
              Explorez les 5 onglets principaux de navigation ainsi que les 5 moteurs d&apos;analyse IA en direct, puis
              cliquez sur n&apos;importe quel écran pour ouvrir l&apos;explication complète de la fonctionnalité.
            </p>
          </Reveal>

          {/* Deck Mode Switcher (Onglets Principaux vs Terminal & Multi-Actifs vs Moteurs IA) */}
          <Reveal ready={ready} y={14} delay={210} className="mt-6 max-w-full">
            <div className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#d6e7f7] bg-[#eff6fe] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => switchDeck('core')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 ${
                  deck === 'core'
                    ? 'bg-white text-[#0a0a0a] shadow-xs'
                    : 'text-[#111111]/65 hover:text-[#111111]'
                }`}
              >
                Navigation (5)
              </button>
              <button
                type="button"
                onClick={() => switchDeck('terminal')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 ${
                  deck === 'terminal'
                    ? 'bg-white text-[#0284c7] shadow-xs'
                    : 'text-[#111111]/65 hover:text-[#111111]'
                }`}
              >
                Terminal &amp; Multi-Actifs (5)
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
                Moteurs IA (5)
              </button>
            </div>
          </Reveal>

          {/* Interactive 5-Screen Switcher */}
          <Reveal ready={ready} y={14} delay={250} className="mt-3.5 max-w-full">
            <div
              role="tablist"
              aria-label="Sélection d'écran mobile"
              className="inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-[#d8e8f8] bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {screens.map((item, idx) => {
                const active = idx === activeIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
                      active
                        ? 'bg-ink text-white shadow-[0_6px_18px_rgba(10,10,10,0.2)]'
                        : 'text-[#111111]/68 hover:bg-[#f0f7fe] hover:text-[#111111]'
                    }`}
                  >
                    {item.tab}
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        {/* DESKTOP (>= 1024px): Panoramic 5-Phone Perspective Studio Fan */}
        <Reveal ready={ready} y={36} delay={260} className="mt-14 hidden lg:block">
          <div className="mx-auto grid max-w-[82rem] grid-cols-5 items-center gap-5 xl:gap-7">
            {screens.map((screen, idx) => {
              const offset = idx - activeIdx
              const isFocus = idx === activeIdx
              const distance = Math.abs(offset)

              const postureClass = isFocus
                ? 'z-30 -translate-y-4 scale-[1.06]'
                : distance === 1
                  ? 'z-20 translate-y-2 scale-[0.95] opacity-92 hover:opacity-100'
                  : 'z-10 translate-y-6 scale-[0.89] opacity-80 hover:opacity-95'

              return (
                <div
                  key={screen.id}
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${postureClass}`}
                >
                  <PhoneFrame
                    src={screen.src}
                    alt={`Écran ${screen.title} — AMSter-Trade`}
                    elevated={isFocus}
                    onClick={() => {
                      if (isFocus) onOpenFeature(screen.slug)
                      else setActiveIdx(idx)
                    }}
                  />
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* MOBILE & TABLET (< 1024px): Clean Centered Spotlight Phone + Prev/Next Controls */}
        <div className="mt-9 flex flex-col items-center lg:hidden">
          <div className="relative flex w-full max-w-[21rem] items-center justify-center">
            <button
              type="button"
              aria-label="Écran précédent"
              onClick={() => stepScreen(-1)}
              className="absolute left-0 z-20 grid size-10 place-items-center rounded-full border border-[#d8e8f8] bg-white/95 text-sm text-[#111111] shadow-md transition hover:border-accent"
            >
              <ArrowRightIcon className="rotate-180" />
            </button>

            <div className="w-[14.75rem] sm:w-[16.5rem]">
              <PhoneFrame
                key={activeScreen.id}
                src={activeScreen.src}
                alt={`Écran ${activeScreen.title} — AMSter-Trade`}
                elevated
                onClick={() => onOpenFeature(activeScreen.slug)}
              />
            </div>

            <button
              type="button"
              aria-label="Écran suivant"
              onClick={() => stepScreen(1)}
              className="absolute right-0 z-20 grid size-10 place-items-center rounded-full border border-[#d8e8f8] bg-white/95 text-sm text-[#111111] shadow-md transition hover:border-accent"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        {/* Active Screen Caption & Direct Deep-Dive CTA */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-2xl border border-[#dceaf8] bg-white/90 px-5 py-4 text-center shadow-[0_12px_34px_rgba(15,23,42,0.05)] backdrop-blur-md sm:mt-12 sm:flex-row sm:px-6 sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <span className="size-2 rounded-full bg-accent-deep" />
              <h3 className="text-sm font-bold text-[#0a0a0a] sm:text-base">{activeScreen.title}</h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#111111]/65 sm:text-[13px]">
              {activeScreen.caption}
            </p>
          </div>

          <div className="shrink-0">
            <PillButton
              variant="outline"
              withArrow
              arrow="up-right"
              onClick={() => onOpenFeature(activeScreen.slug)}
            >
              Détails du module
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  )
}
