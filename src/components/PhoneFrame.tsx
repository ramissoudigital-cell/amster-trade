import { useEffect, useRef } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { canHover, createSpring, type SpringInstance } from '../lib/spring'

export interface AppScreenItem {
  id: string
  tab: string
  title: string
  caption: string
  src: string
  slug: FeatureSlug
}

export const CORE_APP_SCREENS: readonly AppScreenItem[] = [
  {
    id: 'home',
    tab: 'Accueil',
    title: 'Accueil & Explorateur Multi-Actifs',
    caption: 'Solde global en temps réel, filtres Crypto / Forex / Actions et listes personnalisées.',
    src: './screens/home-dashboard.png',
    slug: 'simulator-overview',
  },
  {
    id: 'news',
    tab: 'News',
    title: 'Actualités Financières en Direct',
    caption: 'Flux Crypto, Forex, Actions, IA et Communauté avec compteurs et favoris Read Later.',
    src: './screens/news.png',
    slug: 'explorer-live-news',
  },
  {
    id: 'trade',
    tab: 'Trade',
    title: 'Terminal Graphique & Positions',
    caption: 'Cotations temps réel, unités de temps rapides (1m, 5m, 15m, 30m…), plein écran et passage d’ordres.',
    src: './screens/trade-chart.png',
    slug: 'orders-long-short',
  },
  {
    id: 'wallet',
    tab: 'Wallet',
    title: 'Portefeuille Démo Rechargeable',
    caption: 'Courbe de progression depuis 10 000 $, gains/pertes clôturés et ajout instantané de fonds démo.',
    src: './screens/wallet.png',
    slug: 'wallet-10k-card',
  },
  {
    id: 'profile',
    tab: 'Profil',
    title: 'Mon Compte, Parrainage & Avantages',
    caption: 'Gestion du profil, alertes & signaux, thème clair/sombre, parrainage, récompenses et Ma Carte.',
    src: './screens/profile-account.png',
    slug: 'amster-card-rewards',
  },
]

export const TERMINAL_APP_SCREENS: readonly AppScreenItem[] = [
  {
    id: 'terminal-pro',
    tab: 'Terminal Pro',
    title: 'Terminal Graphique Pro : 34 Styles & Barres',
    caption: 'Mode plein écran immersif avec dock rapide Échange, Timeframe et Barres pour basculer entre 34 styles.',
    src: './screens/terminal-pro.png',
    slug: 'terminal-34-styles',
  },
  {
    id: 'multi-asset',
    tab: 'Multi-Actifs',
    title: 'Comparaison Multi-Actifs (2 à 6)',
    caption: 'Paniers Top 4 Crypto, Géants Tech IA et Forex avec RSI temps réel, Confrontation et Analyse Comparative.',
    src: './screens/multi-asset-compare.png',
    slug: 'multi-asset-compare',
  },
  {
    id: 'trade-fast',
    tab: 'Ordres & 5m',
    title: 'Passage d’Ordres & Suivi des Positions',
    caption: 'Sélecteur rapide 1m / 5m / 15m / 30m, bascule USD et accès immédiat au ticket d’ordre Long / Short.',
    src: './screens/trade-chart.png',
    slug: 'orders-long-short',
  },
  {
    id: 'smc-levels',
    tab: 'Structure SMC',
    title: 'Supports, Résistances & Order Blocks',
    caption: 'Tracé automatique des zones RÉS / SUP, cassures BOS 4H et jauge de Force Algorithmique.',
    src: './screens/ai-screener.png',
    slug: 'ai-screener',
  },
  {
    id: 'replay-quant',
    tab: 'Replay & B/S',
    title: 'Signaux B/S sur Bougies & Replay',
    caption: 'Visualisation historique des points d’entrée (▲ B) et de sortie (✓ TP) avec courbe d’équité.',
    src: './screens/ai-backtesting.png',
    slug: 'ai-backtesting',
  },
]

export const AI_APP_SCREENS: readonly AppScreenItem[] = [
  {
    id: 'ai-signals',
    tab: 'Signaux IA',
    title: 'Signaux IA Temps Réel & Audit R:R',
    caption: 'Niveaux Entrée IA, TP1, TP2 et Stop-Loss sur graphique avec Radar MTF (15m, 1H, 4H) et Win Rate 30j.',
    src: './screens/ai-signals.png',
    slug: 'ai-signals',
  },
  {
    id: 'ai-scanner',
    tab: 'Scanner 2s',
    title: 'Scanner Automatique (540 Marchés)',
    caption: 'Balayage live toutes les 2s des cassures, figures, baleines et divergences avec synthèse IA détaillée.',
    src: './screens/ai-scanner.png',
    slug: 'ai-scanner',
  },
  {
    id: 'ai-screener',
    tab: 'Screener IA',
    title: 'Screener IA Avancé & Score /100',
    caption: 'Notation algorithmique combinant RSI, RVOL, ADX, Order Blocks 4H et carnet d’ordres OBI.',
    src: './screens/ai-screener.png',
    slug: 'ai-screener',
  },
  {
    id: 'ai-backtesting',
    tab: 'Backtesting',
    title: 'Backtesting IA & Auto-Tune Quant',
    caption: 'Test historique EMA Cross / SuperTrend avec Profit Factor, Max Drawdown, ratios Sharpe & Sortino.',
    src: './screens/ai-backtesting.png',
    slug: 'ai-backtesting',
  },
  {
    id: 'ai-predictions',
    tab: 'Prévisions IA',
    title: 'Explication Graphique & Cône 4H',
    caption: 'Objectifs de prix probabilistes, cône de trajectoire multi-périodes, Momentum & Flux et Cascade R:R.',
    src: './screens/ai-predictions.png',
    slug: 'ai-predictions',
  },
]

export const SCREEN_BY_SLUG: Record<FeatureSlug, AppScreenItem> = {
  'simulator-overview': CORE_APP_SCREENS[0],
  'explorer-live-news': CORE_APP_SCREENS[1],
  'terminal-34-styles': TERMINAL_APP_SCREENS[0],
  'multi-asset-compare': TERMINAL_APP_SCREENS[1],
  'orders-long-short': {
    ...CORE_APP_SCREENS[2],
    tab: 'Trade & Ordres',
    title: 'Passage d’Ordres Long / Short & Positions',
  },
  'wallet-10k-card': CORE_APP_SCREENS[3],
  'amster-card-rewards': CORE_APP_SCREENS[4],
  'security-11-settings': {
    ...CORE_APP_SCREENS[4],
    tab: 'Profil & Réglages',
    title: 'Mon Compte, Notifications & Paramètres',
  },
  'ai-quant-suite': AI_APP_SCREENS[0],
  'ai-signals': AI_APP_SCREENS[0],
  'ai-scanner': AI_APP_SCREENS[1],
  'ai-screener': AI_APP_SCREENS[2],
  'ai-backtesting': AI_APP_SCREENS[3],
  'ai-predictions': AI_APP_SCREENS[4],
  'jardel-3d-guides': {
    ...AI_APP_SCREENS[1],
    tab: 'Analyse Guidée',
    title: 'Lecture Pédagogique & Guides Contextuels',
  },
  'plan-standard': {
    ...TERMINAL_APP_SCREENS[0],
    tab: 'AMSter+ Starter',
    title: 'Terminal Pro 16 Styles & Multi-Actifs',
  },
  'plan-pro': {
    ...AI_APP_SCREENS[2],
    tab: 'AMSter+ Pro',
    title: 'Screener IA, Scanner Live & SMC',
  },
  'plan-institutional': {
    ...AI_APP_SCREENS[3],
    tab: 'AMSter+ Elite',
    title: 'Backtesting Auto-Tune, Signaux IA & 33/33',
  },
}

export function PhoneFrame({
  src,
  alt,
  className = '',
  elevated = false,
  interactive = true,
  onClick,
}: {
  src: string
  alt: string
  className?: string
  elevated?: boolean
  interactive?: boolean
  onClick?: () => void
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const spRef = useRef<SpringInstance<{ y: number; scale: number }> | null>(null)

  useEffect(() => {
    if (!interactive) return
    const sp = createSpring({ y: 0, scale: 1 }, { tension: 260, friction: 22 }, (v) => {
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translateY(${v.y}px) scale(${v.scale})`
      }
    })
    spRef.current = sp
    return () => sp.stop()
  }, [interactive])

  return (
    <div
      ref={wrapRef}
      onClick={onClick}
      onMouseEnter={() => interactive && canHover() && spRef.current?.set({ y: -8, scale: 1.02 })}
      onMouseLeave={() => interactive && canHover() && spRef.current?.set({ y: 0, scale: 1 })}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick()
        }
      }}
      className={`group relative select-none will-change-transform ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Soft Sky-Blue Studio Halo Behind Elevated Phone */}
      {elevated && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[3rem] bg-linear-to-b from-[#38bdf8]/28 via-[#C8DFFC]/22 to-transparent blur-2xl"
        />
      )}

      {/* Sculpted Ceramic White / Silver-Pearl Slim Hardware Bezel */}
      <div
        className={`relative rounded-[2.25rem] bg-linear-to-b from-white via-[#fafdff] to-[#edf4fc] p-[6px] sm:rounded-[2.5rem] sm:p-[8px] ${
          elevated
            ? 'shadow-[0_32px_72px_-16px_rgba(15,23,42,0.18),0_12px_30px_-8px_rgba(14,165,233,0.18),0_0_0_1px_rgba(186,214,242,0.9),inset_0_1.5px_1px_#ffffff]'
            : 'shadow-[0_22px_50px_-16px_rgba(15,23,42,0.14),0_6px_18px_-6px_rgba(15,23,42,0.06),0_0_0_1px_rgba(212,226,242,0.95),inset_0_1.5px_1px_#ffffff]'
        }`}
      >
        {/* Subtle Left & Right Silver-White Hardware Buttons */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[20%] -left-[2.5px] h-6 w-[2.5px] rounded-l-sm bg-[#d2dfee] shadow-[inset_1px_0_0_#ffffff]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[30%] -left-[2.5px] h-10 w-[2.5px] rounded-l-sm bg-[#d2dfee] shadow-[inset_1px_0_0_#ffffff]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[26%] -right-[2.5px] h-12 w-[2.5px] rounded-r-sm bg-[#d2dfee] shadow-[inset_-1px_0_0_#ffffff]"
        />

        {/* Inner Crisp Screen Container */}
        <div className="relative overflow-hidden rounded-[1.92rem] bg-white ring-1 ring-[#dce9f6] sm:rounded-[2.1rem]">
          {/* Subtle Top Speaker Micro-Slit */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1/2 z-20 h-[3px] w-10 -translate-x-1/2 rounded-full bg-[#94a3b8]/35"
          />

          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-auto w-full object-cover"
          />

          {/* Subtle Diagonal Glass Specular Reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-white/[0.04] to-white/[0.16] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
      </div>
    </div>
  )
}
