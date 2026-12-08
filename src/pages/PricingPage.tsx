import { useEffect, useRef, useState } from 'react'
import { ArrowUpRightIcon, LogoMark } from '../components/Icons'
import { PhoneFrame } from '../components/PhoneFrame'
import type { FeatureSlug } from '../data/featureCatalog'
import { canHover, createSpring, type SpringInstance } from '../lib/spring'
import { VoxelSeaBackdrop } from '../three/VoxelSeaBackdrop'

type BillingCycle = 'monthly' | 'annual'
type TierLevel = 1 | 2 | 3

interface ProAdvantage {
  label: string
  minTier: TierLevel
}

/**
 * Liste intégrale officielle des 29 lignes d'avantages détaillés d'AMSter+
 * (+ les 4 quotas résumés en haut de chaque carte = 33 / 33 AVANTAGES PRO)
 */
const PRO_ADVANTAGES: ProAdvantage[] = [
  // Débloqués dès Starter (8 lignes + 4 quotas = 12 / 33)
  { label: 'Graphiques Pro (Heikin Ashi Pro, Briques Renko Pro, Kagi, Point & Figure)', minTier: 1 },
  { label: 'Graphiques Structure & Tendance (Baseline Pivot, Zone HLC, Bandes, Bollinger Squeeze)', minTier: 1 },
  { label: 'Indicateurs Pro & Flux (Ichimoku Pro, SuperTrend, VWAP, Ruban 8 EMA)', minTier: 1 },
  { label: 'Outils de tendances avancés (Canaux, Fourches & Schiff)', minTier: 1 },
  { label: "Modèles d'indicateurs, stratégies & détection de chandeliers", minTier: 1 },
  { label: 'Calques, alignement, aimant OHLC & partage de trades', minTier: 1 },
  { label: 'Comparaison Multi-Actifs sur graphique', minTier: 1 },
  { label: 'Export avancé des performances & historique complet', minTier: 1 },

  // Débloqués dès Pro (+11 lignes = 23 / 33)
  { label: 'Graphiques Flux & Volume (Volume Dynamique HD, Volume Profile HD, VWAP Institutionnel, Flux Delta CVD)', minTier: 2 },
  { label: 'Graphiques Orderflow & Profils (Footprint Bid/Ask, Lettres R & T Market Profile TPO, Killzones ICT)', minTier: 2 },
  { label: 'Graphiques Pro Avancés (Smart Money SMC, Nuage Ichimoku Pro, Ruban 8 EMA, Boîtes de Darvas)', minTier: 2 },
  { label: 'Plein écran double-tap & synchronisation Multi-Graphiques', minTier: 2 },
  { label: 'Suite complète Gann & Fibonacci (Retracements, Arcs, Spirales)', minTier: 2 },
  { label: 'Smart Money Concepts (OB, FVG, BOS, CHoCH, Liquidité, Premium/Discount)', minTier: 2 },
  { label: "Motifs harmoniques, Vagues d'Elliott & Cycles de temps", minTier: 2 },
  { label: 'Outils de mesure avancés, VWAP ancré & Profil de volume', minTier: 2 },
  { label: 'Scanner Automatique de figures chartistes', minTier: 2 },
  { label: 'Heatmap de Liquidation en temps réel', minTier: 2 },
  { label: 'Screener IA Avancé multi-critères', minTier: 2 },

  // Débloqués en Elite (+10 lignes = 33 / 33)
  { label: 'Graphiques IA & Exclusifs (SuperTrend AI, Cycle de Wyckoff IA, Elliott & Fibonacci, Harmonique XABCD, Éventail de Gann)', minTier: 3 },
  { label: 'Graphiques Flux Baleines & Orderbook (Radar Baleines Orderflow, Heatmap Liquidité & Stop-Hunt)', minTier: 3 },
  { label: 'Analyse IA instantanée des graphiques', minTier: 3 },
  { label: 'Signaux IA Dédiés en temps réel', minTier: 3 },
  { label: 'Compagnon & Assistant IA permanent contextualisé', minTier: 3 },
  { label: 'Backtesting IA & Bar Replay historique', minTier: 3 },
  { label: 'Ton Coach IA Personnalisé', minTier: 3 },
  { label: 'Dark Pool Simulator (Flux Institutionnels)', minTier: 3 },
  { label: 'Corrélation Multi-Actifs avancée', minTier: 3 },
  { label: 'Stress Test de portefeuille & Mode What-If', minTier: 3 },
]

interface PricingTier {
  slug: FeatureSlug
  level: TierLevel
  name: string
  statusBadge: string
  monthlyPrice: string
  annualPrice: string
  monthlySub: string
  annualSub: string
  popular?: boolean
  desc: string
  progressLabel: string
  unlockedCount: number
  quotas: [string, string, string, string]
  cta: string
}

const PRICING_TIERS: PricingTier[] = [
  {
    slug: 'plan-standard',
    level: 1,
    name: 'Starter',
    statusBadge: 'Active',
    monthlyPrice: '$6.99',
    annualPrice: '$59.99',
    monthlySub: 'ou $59.99 / an',
    annualSub: 'soit $5.00 / mois',
    desc: 'Passez au niveau supérieur avec 16 styles de graphiques (Heikin Ashi, Renko, Kagi, P&F), 5 indicateurs par graphique, 2 graphiques simultanés et 20 alertes.',
    progressLabel: '12 / 33 AVANTAGES PRO',
    unlockedCount: 12,
    quotas: [
      '16 styles de graphiques (Classiques + Pro)',
      '5 indicateurs par graphique',
      '2 graphiques simultanés (Multi-Graphiques)',
      '20 alertes de prix actives',
    ],
    cta: 'Choisir Starter — $6.99',
  },
  {
    slug: 'plan-pro',
    level: 2,
    name: 'Pro',
    statusBadge: 'Populaire ★',
    monthlyPrice: '$14.99',
    annualPrice: '$139.99',
    monthlySub: 'ou $139.99 / an',
    annualSub: 'soit $11.67 / mois',
    popular: true,
    desc: "L'arsenal complet : 27 styles de graphiques (SMC, Footprint, Volume Profile HD, CVD, Ichimoku, Killzones), 15 indicateurs, 4 graphiques simultanés et 100 alertes.",
    progressLabel: '23 / 33 AVANTAGES PRO',
    unlockedCount: 23,
    quotas: [
      '27 styles de graphiques (+ Flux & Orderflow)',
      '15 indicateurs par graphique',
      '4 graphiques simultanés (Multi-Graphiques)',
      '100 alertes de prix actives',
    ],
    cta: 'Choisir Pro — $14.99',
  },
  {
    slug: 'plan-institutional',
    level: 3,
    name: 'Elite',
    statusBadge: 'Master ★',
    monthlyPrice: '$24.99',
    annualPrice: '$229.99',
    monthlySub: 'ou $229.99 / an',
    annualSub: 'soit $19.17 / mois',
    desc: 'Puissance maximale sans limite : tous les 34 styles de graphiques (Radar Baleines, Wyckoff IA, SuperTrend AI, Heatmap), indicateurs et alertes illimités, 8 graphiques simultanés.',
    progressLabel: 'ACCÈS INTÉGRAL (33/33)',
    unlockedCount: 33,
    quotas: [
      'Tous les 34 styles de graphiques (+ IA & Exclusifs)',
      'Indicateurs illimités par graphique',
      '8 graphiques simultanés (Multi-Graphiques)',
      'Alertes illimitées de prix en temps réel',
    ],
    cta: 'Choisir Elite — $24.99',
  },
]

function IncludedBadgeIcon() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#0284c7] text-white shadow-[0_2px_6px_rgba(2,132,199,0.28)]"
    >
      <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5 6.5 11.5 12.5 5" />
      </svg>
    </span>
  )
}

function LockedBadgeIcon() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#f1f5f9] text-[#94a3b8]"
    >
      <svg viewBox="0 0 16 16" width="9" height="9" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
        <path d="M5 5l6 6M11 5l-6 6" />
      </svg>
    </span>
  )
}

function PricingCard({
  tier,
  billing,
  onSelect,
}: {
  tier: PricingTier
  billing: BillingCycle
  onSelect: () => void
}) {
  const cardRef = useRef<HTMLElement>(null)
  const spRef = useRef<SpringInstance<{ y: number; scale: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ y: 0, scale: 1 }, { tension: 260, friction: 22 }, (v) => {
      if (cardRef.current) cardRef.current.style.transform = `translateY(${v.y}px) scale(${v.scale})`
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  const isPopular = Boolean(tier.popular)
  const progressPct = Math.round((tier.unlockedCount / 33) * 100)
  const displayPrice = billing === 'monthly' ? tier.monthlyPrice : tier.annualPrice
  const displayPeriod = billing === 'monthly' ? '/mois (USD)' : '/an (USD)'
  const displaySub = billing === 'monthly' ? tier.monthlySub : tier.annualSub
  const ctaLabel =
    billing === 'monthly'
      ? `Découvrir ${tier.name} — ${tier.monthlyPrice}`
      : `Découvrir ${tier.name} — ${tier.annualPrice}/an`

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => canHover() && spRef.current?.set({ y: -6, scale: 1.008 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ y: 0, scale: 1 })}
      className={`relative flex flex-col justify-between rounded-[1.75rem] bg-white p-5 text-[#111111] will-change-transform sm:p-7 ${
        isPopular
          ? 'border-2 border-accent shadow-[0_28px_72px_rgba(56,189,248,0.34)] lg:-translate-y-2'
          : 'border border-white/95 shadow-[0_24px_60px_rgba(3,7,18,0.48)] hover:border-accent'
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-obsidian shadow-[0_6px_20px_rgba(56,189,248,0.5)]">
          ★ Le plus populaire
        </div>
      )}

      <div>
        {/* AMSter+ Brand & Tier Status Pill */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-tight text-[#0a0a0a]">
            <LogoMark className="text-base text-[#0a0a0a]" />
            <span>AMSter+</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cde5fb] bg-[#eff8ff] px-3 py-1 text-[11px] font-bold text-[#0284c7]">
            <span className="size-1.5 rounded-full bg-[#0ea5e9]" />
            {tier.statusBadge}
          </span>
        </div>

        {/* Tier Title */}
        <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0a0a0a] sm:text-3xl">{tier.name}</h2>

        {/* Price Block (Exact App Format) */}
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-4xl font-black tracking-[-0.035em] text-[#0a0a0a] sm:text-[2.65rem]">{displayPrice}</span>
          <div className="flex flex-col text-[11px] leading-tight font-medium text-[#111111]/55">
            <span>{displayPeriod}</span>
            <span className="font-semibold text-[#0284c7]">{displaySub}</span>
          </div>
        </div>

        {/* Official Tier Description */}
        <p className="mt-3 text-xs leading-relaxed text-[#111111]/72 sm:text-[13px]">{tier.desc}</p>

        {/* Progress Counter + 7j offerts + Progress Bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.05em] text-[#0284c7]">
              {tier.progressLabel}
            </span>
            <span className="rounded-full border border-[#bae6fd] bg-[#f0f9ff] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0284c7]">
              7j offerts
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e6eff8]">
            <div
              className="h-full rounded-full bg-linear-to-r from-[#0284c7] to-[#38bdf8] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* 2x2 Core Quotas Summary Box (4 Advantages) */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-[#e2eef9] bg-[#f7fbff] p-3">
          {tier.quotas.map((quota) => (
            <div key={quota} className="flex items-start gap-2 text-[11px] leading-snug font-semibold text-[#0a0a0a]">
              <IncludedBadgeIcon />
              <span>{quota}</span>
            </div>
          ))}
        </div>

        <div className="my-4 h-px w-full bg-[#e6eff8]" />

        {/* Complete 29-Line Avantages Pro Checklist (Included vs Locked per Tier) */}
        <ul className="flex flex-col gap-2.5 text-xs leading-snug">
          {PRO_ADVANTAGES.map((adv) => {
            const included = tier.level >= adv.minTier
            return (
              <li
                key={adv.label}
                className={`flex items-start gap-2.5 ${
                  included ? 'font-medium text-[#0a0a0a]' : 'text-[#94a3b8]'
                }`}
              >
                {included ? <IncludedBadgeIcon /> : <LockedBadgeIcon />}
                <span>{adv.label}</span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Bottom CTA -> Opens Full Dedicated Plan Page */}
      <div className="mt-7 pt-2">
        <button
          type="button"
          onClick={onSelect}
          className={`group flex w-full items-center justify-between rounded-full py-2 pl-5 pr-2 text-xs font-bold tracking-[-0.01em] transition-all duration-200 sm:text-sm ${
            isPopular
              ? 'bg-ink text-white shadow-[0_12px_28px_rgba(10,10,10,0.22)] hover:bg-[#0284c7]'
              : 'border border-[#d6e6f5] bg-[#f4f9fe] text-[#0a0a0a] hover:border-ink hover:bg-ink hover:text-white'
          }`}
        >
          <span>{ctaLabel}</span>
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center rounded-full text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isPopular
                ? 'bg-accent text-obsidian group-hover:bg-white group-hover:text-[#0a0a0a]'
                : 'bg-ink text-accent group-hover:bg-accent group-hover:text-obsidian'
            }`}
          >
            <ArrowUpRightIcon />
          </span>
        </button>
        <p className="mt-2.5 text-center text-[11px] font-medium text-[#111111]/55">
          0 $ débité aujourd&apos;hui · Annulable en 1 clic pendant les 7 jours d&apos;essai
        </p>
      </div>
    </article>
  )
}

export function PricingPage({
  onBackHome,
  onOpenFeature,
}: {
  onBackHome: () => void
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  const [billing, setBilling] = useState<BillingCycle>('monthly')

  return (
    <section aria-label="Abonnements AMSter-Trade" className="relative min-h-svh overflow-x-clip bg-obsidian text-white">
      {/* Full-Viewport Sticky Rolling 3D Voxel Sea + Mirrored Giant Headline Backdrop (Hero 25 style) */}
      <div className="sticky top-0 z-0 -mb-[100svh] h-svh w-full">
        <VoxelSeaBackdrop headline="ABONNEMENTS" subline="AMSTER+ • STARTER • PRO • ELITE" />
      </div>

      {/* Foreground Content Layer Floating Over the Rolling Voxel Sea */}
      <div className="relative z-10 pb-20 sm:pb-28">
        {/* Hero 25 Giant Headline Stage */}
        <div className="shell flex flex-col items-center px-4 pt-24 pb-8 text-center sm:px-8 sm:pt-30 sm:pb-12">
          <div className="flex w-full items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-accent hover:bg-white/15"
            >
              <span aria-hidden="true">←</span> Retour à l&apos;accueil
            </button>

            <span className="hidden items-center gap-2 rounded-full border border-accent/35 bg-accent/12 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-accent backdrop-blur-md sm:inline-flex">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
              PASSER À AMSTER+ • 7 JOURS D&apos;ESSAI OFFERTS
            </span>
          </div>

          {/* Viewport-Fitting Giant Headline Mirrored Directly Into the Rolling Voxel Sea Below */}
          <div className="mt-8 w-full select-none sm:mt-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent-soft/85 sm:text-xs">
              Passer à AMSter+ • 33 Avantages Pro
            </p>
            <h1 className="mt-2 w-full bg-linear-to-b from-white via-white to-accent-soft/85 bg-clip-text text-[clamp(2.45rem,10.2vw,8.8rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-transparent drop-shadow-[0_12px_42px_rgba(56,189,248,0.28)]">
              ABONNEMENTS
            </h1>
            <div
              aria-hidden="true"
              className="mx-auto mt-1 h-[2px] w-48 rounded-full bg-linear-to-r from-transparent via-accent/70 to-transparent sm:w-80"
            />
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/75 sm:mt-5 sm:text-base">
              Comparez les 33 avantages officiels d&apos;AMSter+ entre les formules Starter ($6.99), Pro ($14.99) et
              Elite ($24.99) — tout en vous entraînant exclusivement en fonds virtuels sans risque.
            </p>
          </div>

          {/* Interactive Annuel / Mensuel Billing Switch (Matches App Video) */}
          <div className="mt-7 inline-flex items-center rounded-full border border-white/20 bg-white/95 p-1 text-xs font-bold shadow-[0_14px_34px_rgba(3,7,18,0.4)]">
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`rounded-full px-5 py-2 transition-all ${
                billing === 'annual'
                  ? 'bg-[#e0f2fe] text-[#0284c7] shadow-xs'
                  : 'text-[#111111]/65 hover:text-[#0a0a0a]'
              }`}
            >
              Annuel
            </button>
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-full px-5 py-2 transition-all ${
                billing === 'monthly'
                  ? 'bg-[#e0f2fe] text-[#0284c7] shadow-xs'
                  : 'text-[#111111]/65 hover:text-[#0a0a0a]'
              }`}
            >
              Mensuel
            </button>
          </div>
        </div>

        {/* 3 White Subscription Cards (Starter $6.99, Pro $14.99, Elite $24.99) Floating Over the Voxel Sea */}
        <div className="shell px-4 pt-2 sm:px-8 sm:pt-4">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
            {PRICING_TIERS.map((tier) => (
              <PricingCard
                key={tier.slug}
                tier={tier}
                billing={billing}
                onSelect={() => onOpenFeature(tier.slug)}
              />
            ))}
          </div>

          {/* 3D Angled Floating Trio of Unlocked AMSter+ App Screens Over the Rolling Voxel Sea */}
          <div className="mx-auto mt-14 max-w-5xl sm:mt-20">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-accent backdrop-blur-md">
                Aperçu Réel des Outils Débloqués
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                Du Multi-Actifs jusqu&apos;au Backtesting Auto-Tune IA.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 items-center justify-items-center gap-10 py-4 md:grid-cols-3 md:gap-6">
              {/* Starter Preview */}
              <div className="flex flex-col items-center">
                <div className="w-[12.25rem] sm:w-[13.25rem]">
                  <PhoneFrame
                    src="./screens/multi-asset-compare.png"
                    alt="Starter — Comparaison Multi-Actifs"
                    tilt={-8.5}
                    rotateY={14}
                    rotateX={4}
                    float
                    floatPhase={0.2}
                    parallax={-14}
                    onClick={() => onOpenFeature('plan-standard')}
                  />
                </div>
                <span className="mt-5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md">
                  Starter · Multi-Actifs &amp; 16 Styles
                </span>
              </div>

              {/* Pro Preview (Center Elevated) */}
              <div className="flex flex-col items-center md:-translate-y-4">
                <div className="w-[13.25rem] sm:w-[14.5rem]">
                  <PhoneFrame
                    src="./screens/ai-screener.png"
                    alt="Pro — Screener IA Avancé & SMC"
                    elevated
                    tilt={2.5}
                    rotateY={-8}
                    rotateX={3}
                    float
                    floatPhase={1.9}
                    parallax={16}
                    onClick={() => onOpenFeature('plan-pro')}
                  />
                </div>
                <span className="mt-5 rounded-full border border-accent/45 bg-accent/18 px-3.5 py-1 text-[11px] font-bold text-accent-soft backdrop-blur-md">
                  Pro ★ · Screener IA &amp; Scanner 2s
                </span>
              </div>

              {/* Elite Preview */}
              <div className="flex flex-col items-center">
                <div className="w-[12.25rem] sm:w-[13.25rem]">
                  <PhoneFrame
                    src="./screens/ai-backtesting.png"
                    alt="Elite — Backtesting IA Auto-Tune"
                    tilt={8.5}
                    rotateY={-14}
                    rotateX={4}
                    float
                    floatPhase={3.5}
                    parallax={-14}
                    onClick={() => onOpenFeature('plan-institutional')}
                  />
                </div>
                <span className="mt-5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md">
                  Elite ★ · Signaux &amp; Backtesting IA
                </span>
              </div>
            </div>
          </div>

          {/* Simulator Compliance & Transparency Strip */}
          <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-white/90 bg-white/95 p-4 text-center text-xs leading-relaxed text-[#111111]/75 shadow-[0_16px_40px_rgba(3,7,18,0.35)] sm:mt-12 sm:p-5">
            <strong className="font-semibold text-[#0284c7]">Note importante — Simulateur Uniquement :</strong>{' '}
            AMSter-Trade n&apos;est pas un courtier financier (No Broker). Les formules AMSter+ (Starter, Pro et Elite)
            débloquent les outils graphiques, l&apos;Orderflow et les moteurs IA de l&apos;application avec 7 jours
            d&apos;essai offerts ; toutes les transactions et le capital de 10 000 $ restent 100 % virtuels.
          </div>
        </div>
      </div>
    </section>
  )
}
