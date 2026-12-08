import type { PageRoute } from '../App'
import { ArrowRightIcon, ArrowUpRightIcon, LogoMark } from '../components/Icons'
import { PhoneFrame, SCREEN_BY_SLUG } from '../components/PhoneFrame'
import { Eyebrow, GooglePlayButton, Reveal } from '../components/Primitives'
import { FEATURE_CATALOG, type FeatureSlug } from '../data/featureCatalog'

export function FeatureDetailPage({
  slug,
  onBack,
  onSelectFeature,
  onNavigatePage,
}: {
  slug: FeatureSlug
  onBack: () => void
  onSelectFeature: (next: FeatureSlug) => void
  onNavigatePage: (page: PageRoute) => void
}) {
  const data = FEATURE_CATALOG[slug] ?? FEATURE_CATALOG['simulator-overview']
  const matchedScreen = SCREEN_BY_SLUG[slug]

  let screenCardCounter = 0

  return (
    <section aria-label={data.title} className="bg-white pb-16 sm:pb-24">
      {/* Solo Hero (2-column with real app White Ceramic PhoneFrame) */}
      <div className="solo-cyclorama rounded-b-[1.5rem] pt-22 pb-12 sm:rounded-b-card sm:pt-32 sm:pb-20">
        <div className="shell grid grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div
            className={`flex flex-col items-start gap-4 sm:gap-5 ${
              matchedScreen ? 'lg:col-span-7 xl:col-span-8' : 'lg:col-span-12'
            }`}
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/85 px-4 py-2 text-xs font-semibold text-[#111111] shadow-xs backdrop-blur-md transition-colors hover:border-accent"
            >
              <span aria-hidden="true">←</span> Retour
            </button>

            <Eyebrow live>{data.category}</Eyebrow>

            <h1 className="max-w-[24ch] text-[1.9rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-[3.55rem]">
              {data.title}
            </h1>

            <p className="max-w-3xl text-sm leading-relaxed text-[#111111]/74 sm:text-lg">{data.subtitle}</p>

            <div className="mt-1 flex flex-wrap gap-2 sm:mt-2 sm:gap-2.5">
              {data.pills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-[#111111] sm:px-4 sm:py-2"
                >
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent-deep" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {matchedScreen && (
            <div className="flex flex-col items-center justify-center py-3 lg:col-span-5 xl:col-span-4">
              <div className="w-[13.25rem] sm:w-[15rem]">
                <PhoneFrame
                  src={matchedScreen.src}
                  alt={`Aperçu mobile — ${matchedScreen.title}`}
                  elevated
                  tilt={4.5}
                  rotateY={-11}
                  rotateX={3}
                  float
                  floatPhase={0.8}
                  parallax={14}
                />
              </div>
              <span className="mt-5 rounded-full border border-white/85 bg-white/85 px-3.5 py-1 text-[11px] font-semibold text-[#0284c7] shadow-xs backdrop-blur-md">
                Capture réelle · {matchedScreen.tab}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="shell px-4 pt-12 sm:px-8 sm:pt-20">
        {/* 3 Key Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {data.metrics.map((m) => (
            <div key={m.label} className="rounded-[1.5rem] bg-ink p-6 text-white sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.05em] text-accent">{m.label}</span>
              <div className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">{m.value}</div>
              <p className="mt-2.5 text-xs leading-relaxed text-white/65 sm:text-sm">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Detailed Breakdown Header */}
        <div className="mt-14 mb-8 flex flex-col items-start gap-3 sm:mt-20 sm:mb-12">
          <Eyebrow bordered>Explication Complète de la Fonctionnalité</Eyebrow>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-4xl">
            Tout ce que ce module vous permet de faire
          </h2>
        </div>

        {/* Architectural White Cards (Studio Split Showcase when block.screen is present) */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {data.blocks.map((block) => {
            if (block.screen) {
              const isReversed = screenCardCounter % 2 === 1
              screenCardCounter += 1
              const canJump = Boolean(block.screen.targetSlug && block.screen.targetSlug !== slug)

              return (
                <Reveal key={block.code} ready y={28} className="md:col-span-2">
                  <article className="grid grid-cols-1 items-center gap-7 rounded-[1.5rem] border border-[#dce9f5] bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:rounded-card sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                    {/* Text Explanation Column */}
                    <div className={`flex flex-col justify-between lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full border border-[#d8eaf8] bg-[#f0f8ff] px-3 py-1 font-mono text-xs font-bold text-[#0284c7]">
                            {block.code}
                          </span>
                          <LogoMark className="text-lg text-[#0a0a0a]/80" />
                        </div>

                        <h3 className="mt-4 text-xl font-bold tracking-[-0.015em] text-[#0a0a0a] sm:text-2xl lg:text-[1.65rem]">
                          {block.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#111111]/70 sm:text-base">{block.desc}</p>

                        <ul className="mt-5 flex flex-col gap-3 border-t border-[#ebf2f9] pt-5 text-xs leading-relaxed text-[#111111]/85 sm:text-sm">
                          {block.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-deep" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {canJump && block.screen.targetSlug && (
                        <div className="mt-6 pt-1">
                          <button
                            type="button"
                            onClick={() => onSelectFeature(block.screen!.targetSlug!)}
                            className="inline-flex items-center gap-2 rounded-full border border-[#d6e7f7] bg-[#f6faff] px-4 py-2 text-xs font-semibold text-[#0284c7] transition-all hover:border-accent hover:bg-[#eaf4ff]"
                          >
                            <span>Ouvrir la fiche complète de ce module</span>
                            <ArrowRightIcon />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Respective App Screenshot in 3D Tilted & Levitating Black Titanium PhoneFrame */}
                    <div
                      className={`flex flex-col items-center justify-center rounded-[1.35rem] border border-[#e3eef9] bg-linear-to-b from-[#f0f7ff] via-[#f8fbff] to-white px-5 py-9 sm:px-8 sm:py-10 lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="w-[12.25rem] sm:w-[13.75rem]">
                        <PhoneFrame
                          src={block.screen.src}
                          alt={`Capture mobile — ${block.title}`}
                          elevated
                          tilt={isReversed ? 4.5 : -4.5}
                          rotateY={isReversed ? 11 : -11}
                          rotateX={3}
                          float
                          floatPhase={isReversed ? 2.4 : 0.7}
                          parallax={isReversed ? -14 : 14}
                          onClick={
                            canJump && block.screen.targetSlug
                              ? () => onSelectFeature(block.screen!.targetSlug!)
                              : undefined
                          }
                        />
                      </div>
                      <span className="mt-5 rounded-full border border-[#dceaf8] bg-white px-3.5 py-1 text-center text-[11px] font-semibold text-[#0284c7] shadow-2xs">
                        {block.screen.label}
                      </span>
                    </div>
                  </article>
                </Reveal>
              )
            }

            return (
              <article
                key={block.code}
                className="flex flex-col justify-between gap-5 rounded-[1.5rem] border border-[#dce9f5] bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)] sm:rounded-card sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#d8eaf8] bg-[#f0f8ff] px-3 py-1 font-mono text-xs font-bold text-[#0284c7]">
                      {block.code}
                    </span>
                    <LogoMark className="text-lg text-[#0a0a0a]/80" />
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-[-0.015em] text-[#0a0a0a] sm:text-2xl">{block.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/68">{block.desc}</p>

                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-[#ebf2f9] pt-4 text-xs leading-relaxed text-[#111111]/82 sm:text-sm">
                    {block.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-deep" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>

        {/* 3-Step Practical Workflow */}
        <div className="mt-14 rounded-[1.5rem] border border-line bg-surface p-6 sm:mt-20 sm:rounded-card sm:p-12">
          <div className="max-w-2xl">
            <Eyebrow>Fonctionnement étape par étape</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#111111] sm:text-4xl">
              Comment l&apos;utiliser dans AMSter-Trade
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {data.steps.map((s) => (
              <div key={s.step} className="rounded-card-sm border border-line bg-white p-5 sm:p-6">
                <span className="inline-grid size-9 place-items-center rounded-full bg-ink font-mono text-xs font-bold text-accent">
                  {s.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#111111] sm:text-lg">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7">
            <div className="flex flex-wrap items-center gap-3">
              <GooglePlayButton eyebrow="Télécharger sur" />
              <button
                type="button"
                onClick={() => onNavigatePage('pricing')}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#d6e6f5] bg-white px-5 py-3 text-xs font-semibold text-[#111111] transition-colors hover:border-accent sm:text-sm"
              >
                <span>Voir les abonnements (6.99$ – 24.99$)</span>
                <ArrowUpRightIcon className="text-accent-deep" />
              </button>
            </div>

            <span className="text-xs font-medium text-muted">
              Simulateur 100 % virtuel (No Broker) • Aucune donnée bancaire requise.
            </span>
          </div>
        </div>

        {/* Related Modules */}
        <div className="mt-12 sm:mt-16">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted">Explorer aussi en détail</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {data.related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onSelectFeature(rel.slug)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#dce9f5] bg-white px-5 py-4 text-left text-sm font-semibold text-[#111111] transition-all hover:border-accent hover:shadow-sm"
              >
                <span>{rel.label}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-accent-deep transition-transform group-hover:translate-x-0.5 group-hover:bg-ink group-hover:text-accent">
                  <ArrowRightIcon />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
