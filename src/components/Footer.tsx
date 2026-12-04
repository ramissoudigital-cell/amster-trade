import type { PageRoute } from '../App'
import type { FeatureSlug } from '../data/featureCatalog'
import { GOOGLE_PLAY_URL, SOCIAL_URLS } from '../lib/constants'
import { BrandLogoBadge } from './Icons'
import LaserFlow from './LaserFlow'
import { AnimatedLink, GooglePlayButton, LineReveal, PillButton } from './Primitives'

export function LaserFlowFooterShowcase({
  onNavigatePage,
}: {
  onNavigatePage: (page: PageRoute) => void
}) {
  return (
    <div className="relative mt-4 flex min-h-[70svh] w-full flex-col justify-between overflow-hidden bg-obsidian text-white sm:mt-6 sm:min-h-[85svh]">
      <div className="absolute inset-0">
        <LaserFlow
          beamPosition={0.62}
          surfaceLevel={0.78}
          color="#38bdf8"
          intensity={1.8}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          revealRadius={220}
          revealOpacity={0.6}
          beamWidth={1.5}
          streaks={1.5}
          dots={1}
          pulse={1.5}
          speed={1.5}
          seed={3}
          mouseInteraction
          intro
        />
      </div>

      {/* Dégradés de fusion haut et gauche (sans aucun cadre fermé) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-obsidian to-transparent sm:h-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-linear-to-r from-obsidian/88 via-obsidian/45 to-obsidian/15 md:w-[58%] md:from-obsidian/80 md:via-obsidian/20 md:to-transparent"
      />

      {/* Typographie flottante façon Hero & bouton Google Play */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-20 md:px-14">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-accent-soft md:text-[14px]">
            <BrandLogoBadge size="sm" />
            <span>AMSter-Trade Mobile</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/15 px-2.5 py-1 text-[10px] font-bold tracking-wide text-accent sm:px-3 sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
            SIMULATEUR ÉDUCATIF · 100 % VIRTUEL · NO BROKER
          </span>
        </div>

        <h2 className="mt-4 max-w-3xl text-[1.85rem] font-bold leading-[1.12] tracking-[-0.025em] sm:text-5xl lg:text-[clamp(2.5rem,4.1vw,4.5rem)]">
          <span className="block text-white">Apprenez le trading IA.</span>
          <span className="block text-accent text-glow">Sans aucun risque financier.</span>
        </h2>

        <p className="mt-4 max-w-[540px] text-xs font-normal leading-[1.7] text-white/70 sm:mt-6 sm:text-[14px] sm:text-white/65">
          Téléchargez le simulateur éducatif <strong className="font-bold text-accent-soft">AMSter-Trade</strong> sur
          Google Play : capital démo rechargeable de 10 000 $, 34 styles graphiques Pro, 10 outils IA, compagnon vocal
          3D « Jardel » et Ma AMSter-Carte 3D — aucun courtier, aucun dépôt bancaire.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">
          <GooglePlayButton size="lg" />

          <div className="flex flex-wrap items-center gap-4 font-mono text-[12px] text-white/60 sm:gap-5">
            <a
              href="#/abonnement"
              onClick={(e) => {
                e.preventDefault()
                onNavigatePage('pricing')
              }}
              className="transition hover:text-accent"
            >
              Abonnements →
            </a>
            <a
              href="#/leadership"
              onClick={(e) => {
                e.preventDefault()
                onNavigatePage('team')
              }}
              className="transition hover:text-accent"
            >
              Leadership →
            </a>
            <a
              href="#/conditions"
              onClick={(e) => {
                e.preventDefault()
                onNavigatePage('terms')
              }}
              className="transition hover:text-accent"
            >
              Conditions →
            </a>
            <a
              href="#/privacy"
              onClick={(e) => {
                e.preventDefault()
                onNavigatePage('privacy')
              }}
              className="transition hover:text-accent"
            >
              Confidentialité →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Footer({
  seamlessTop = false,
  onOpenFeature,
  onNavigatePage,
  onNavigateSection,
}: {
  seamlessTop?: boolean
  onOpenFeature: (slug: FeatureSlug) => void
  onNavigatePage: (page: PageRoute) => void
  onNavigateSection: (id: string) => void
}) {
  return (
    <footer
      className={`relative overflow-hidden bg-obsidian text-white ${
        seamlessTop ? 'border-t border-white/10' : 'rounded-t-[1.5rem] sm:rounded-t-card'
      }`}
    >
      <div className="relative overflow-hidden">
        <div className="shell relative z-10 px-4 pt-14 pb-8 sm:px-8 sm:pt-20 sm:pb-10 lg:pt-24">
          {/* CTA Row */}
          <div className="flex flex-col items-start gap-6 border-b border-white/10 pb-11 sm:gap-8 sm:pb-16 lg:flex-row lg:items-end lg:justify-between">
            <LineReveal
              as="h2"
              text="Prêt à vous entraîner sur notre simulateur de trading ?"
              lines={['Prêt à vous entraîner', 'sur notre simulateur', 'de trading ?']}
              stagger={100}
              className="max-w-[18ch] text-3xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-5xl md:text-6xl"
            />

            <PillButton withArrow arrow="up-right" footerGlow onClick={() => onOpenFeature('simulator-overview')}>
              Découvrir le simulateur
            </PillButton>
          </div>

          {/* 4 Columns */}
          <div className="grid grid-cols-1 gap-9 py-11 sm:grid-cols-2 sm:gap-12 sm:py-16 lg:grid-cols-4">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2.5 text-lg font-semibold">
                <BrandLogoBadge size="md" />
                <span>AMSter-Trade</span>
              </div>
              <p className="max-w-[21rem] text-sm leading-relaxed text-white/55">
                AMSter-Trade est un simulateur de trading éducatif 100 % virtuel : apprenez à analyser les marchés et
                gérer le risque sans courtier et sans argent réel.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-medium uppercase tracking-[0.025em] text-white/40">Simulateur</h3>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <AnimatedLink
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigateSection('about')
                    }}
                  >
                    Présentation
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigateSection('features')
                    }}
                  >
                    Outils Éducatifs
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink
                    href="#/abonnement"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigatePage('pricing')
                    }}
                  >
                    Abonnements (6.99$ – 24.99$)
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink
                    href="#/leadership"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigatePage('team')
                    }}
                  >
                    Leadership
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink
                    href="#/conditions"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigatePage('terms')
                    }}
                  >
                    Conditions d&apos;utilisation
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink
                    href="#/privacy"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigatePage('privacy')
                    }}
                  >
                    Politique de confidentialité
                  </AnimatedLink>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-medium uppercase tracking-[0.025em] text-white/40">Modules Clés</h3>
              <ul className="flex flex-col gap-3 text-sm">
                {(
                  [
                    { lbl: 'Terminal Pro (34 Styles)', slug: 'terminal-34-styles' },
                    { lbl: 'Suite 10 Outils IA & Quant', slug: 'ai-quant-suite' },
                    { lbl: 'Compagnon 3D « Jardel »', slug: 'jardel-3d-guides' },
                    { lbl: 'Portefeuille 10 000 $ & Carte 3D', slug: 'wallet-10k-card' },
                  ] as const
                ).map((item) => (
                  <li key={item.lbl}>
                    <AnimatedLink
                      href={`#/detail/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault()
                        onOpenFeature(item.slug)
                      }}
                    >
                      {item.lbl}
                    </AnimatedLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-medium uppercase tracking-[0.025em] text-white/40">Contact &amp; Réseaux</h3>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <AnimatedLink href="mailto:contact@amster-trade.com">contact@amster-trade.com</AnimatedLink>
                </li>
                <li>
                  <AnimatedLink href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
                    Google Play Store
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink href={SOCIAL_URLS.twitter} target="_blank" rel="noopener noreferrer">
                    X / Twitter
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink href={SOCIAL_URLS.discord} target="_blank" rel="noopener noreferrer">
                    Discord Apprenants
                  </AnimatedLink>
                </li>
                <li>
                  <AnimatedLink href={SOCIAL_URLS.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </AnimatedLink>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-white/45 sm:flex-row sm:pt-8 sm:text-left">
            <span>
              © 2026 AMSter-Trade — Simulateur de trading éducatif uniquement (aucun courtier, aucun argent réel).
            </span>
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
              <AnimatedLink
                legal
                href="#/conditions"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigatePage('terms')
                }}
              >
                Conditions d&apos;utilisation
              </AnimatedLink>
              <AnimatedLink
                legal
                href="#/privacy"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigatePage('privacy')
                }}
              >
                Politique de confidentialité
              </AnimatedLink>
              <AnimatedLink
                legal
                href="#/leadership"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigatePage('team')
                }}
              >
                Leadership
              </AnimatedLink>
            </div>
          </div>
        </div>

        {/* Full-Width Unclipped Brand Watermark (100% legible on Mobile & Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none px-3 pt-4 pb-2 text-center font-extrabold leading-none tracking-[-0.035em] whitespace-nowrap sm:px-6 sm:pt-6 sm:pb-3"
        >
          <span className="inline-block bg-linear-to-b from-white/28 via-accent/24 to-accent/6 bg-clip-text text-[clamp(1.65rem,10.8vw,10.25rem)] text-transparent">
            AMSTER-TRADE
          </span>
        </div>
      </div>

      {/* LaserFlow Animated Open Showcase Section */}
      <LaserFlowFooterShowcase onNavigatePage={onNavigatePage} />
    </footer>
  )
}
