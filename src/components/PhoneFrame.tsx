import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { canHover, createSpring, prefersReducedMotion, type SpringInstance } from '../lib/spring'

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

/**
 * Helper to generate an SVG rounded-rectangle path (clockwise or counter-clockwise for evenodd cutouts).
 */
function roundedRectPath(x: number, y: number, w: number, h: number, r: number, ccw = false): string {
  const rx = Math.min(r, w / 2, h / 2)
  if (!ccw) {
    return [
      `M ${x + rx} ${y}`,
      `H ${x + w - rx}`,
      `A ${rx} ${rx} 0 0 1 ${x + w} ${y + rx}`,
      `V ${y + h - rx}`,
      `A ${rx} ${rx} 0 0 1 ${x + w - rx} ${y + h}`,
      `H ${x + rx}`,
      `A ${rx} ${rx} 0 0 1 ${x} ${y + h - rx}`,
      `V ${y + rx}`,
      `A ${rx} ${rx} 0 0 1 ${x + rx} ${y}`,
      'Z',
    ].join(' ')
  }
  return [
    `M ${x + rx} ${y}`,
    `A ${rx} ${rx} 0 0 0 ${x} ${y + rx}`,
    `V ${y + h - rx}`,
    `A ${rx} ${rx} 0 0 0 ${x + rx} ${y + h}`,
    `H ${x + w - rx}`,
    `A ${rx} ${rx} 0 0 0 ${x + w} ${y + h - rx}`,
    `V ${y + rx}`,
    `A ${rx} ${rx} 0 0 0 ${x + w - rx} ${y}`,
    'Z',
  ].join(' ')
}

// Precomputed concentric flagship hardware contours (viewBox 533 x 1138)
const TITANIUM_BAND_PATH = `${roundedRectPath(7, 6, 519, 1126, 82, false)} ${roundedRectPath(14.5, 13.5, 504, 1111, 74.5, true)}`
const GLASS_BEZEL_PATH = `${roundedRectPath(14.5, 13.5, 504, 1111, 74.5, false)} ${roundedRectPath(31, 31, 471, 1076, 57, true)}`
const SCREEN_APERTURE_PATH = roundedRectPath(31, 31, 471, 1076, 57, false)

type PoseVec = {
  y: number
  scale: number
  rx: number
  ry: number
  rz: number
  sheenX: number
}

export function PhoneFrame({
  src,
  alt,
  className = '',
  elevated = false,
  interactive = true,
  tilt = 0,
  rotateY = 0,
  rotateX = 0,
  float = false,
  floatPhase = 0,
  parallax = 0,
  onClick,
}: {
  src: string
  alt: string
  className?: string
  elevated?: boolean
  interactive?: boolean
  /** Resting Z-axis tilt angle in degrees (e.g. -8 or +5.5) */
  tilt?: number
  /** Resting 3D Y-axis perspective angle in degrees (e.g. -11 or +12) */
  rotateY?: number
  /** Resting 3D X-axis perspective angle in degrees (e.g. 3.5) */
  rotateX?: number
  /** Enable continuous organic 60fps levitation while in viewport */
  float?: boolean
  /** Phase offset in radians so neighboring phones counter-float naturally */
  floatPhase?: number
  /** Scroll-driven vertical parallax amplitude in pixels (e.g. 16 or -18) */
  parallax?: number
  onClick?: () => void
}) {
  const outerRef = useRef<HTMLDivElement>(null)
  const rigRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<SVGPathElement>(null)
  const spRef = useRef<SpringInstance<PoseVec> | null>(null)

  // Live physics state refs (zero React re-renders during 60/120fps motion)
  const springValRef = useRef<PoseVec>({
    y: 0,
    scale: 1,
    rx: rotateX,
    ry: rotateY,
    rz: tilt,
    sheenX: 0,
  })
  const floatOffsetRef = useRef({ y: 0, rz: 0 })
  const scrollOffsetRef = useRef(0)
  const hoveredRef = useRef(false)

  // Silky OLED screen cross-fade when `src` changes dynamically
  const [displaySrc, setDisplaySrc] = useState(src)
  const [prevSrc, setPrevSrc] = useState<string | null>(null)
  const [fadeEntering, setFadeEntering] = useState(false)

  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')

  useEffect(() => {
    if (src === displaySrc) return
    setPrevSrc(displaySrc)
    setDisplaySrc(src)
    setFadeEntering(true)

    // Subtle tactile spring pulse when the screen content morphs
    if (!prefersReducedMotion() && spRef.current && !hoveredRef.current) {
      spRef.current.set({
        y: -5,
        scale: 1.018,
        rx: rotateX + 1.2,
        ry: rotateY * 0.85,
        rz: tilt * 0.92,
        sheenX: 16,
      })
      const tPulse = window.setTimeout(() => {
        if (!hoveredRef.current) {
          spRef.current?.set({
            y: 0,
            scale: 1,
            rx: rotateX,
            ry: rotateY,
            rz: tilt,
            sheenX: 0,
          })
        }
      }, 150)
      const tFade = window.setTimeout(() => {
        setPrevSrc(null)
        setFadeEntering(false)
      }, 380)
      return () => {
        window.clearTimeout(tPulse)
        window.clearTimeout(tFade)
      }
    }

    const tFade = window.setTimeout(() => {
      setPrevSrc(null)
      setFadeEntering(false)
    }, 360)
    return () => window.clearTimeout(tFade)
  }, [src, displaySrc, rotateX, rotateY, tilt])

  const applyComposeTransform = () => {
    const el = rigRef.current
    if (!el) return
    const s = springValRef.current
    const f = floatOffsetRef.current
    const py = scrollOffsetRef.current
    const totalY = s.y + f.y + py
    const totalRz = s.rz + f.rz
    el.style.transform = `perspective(1200px) translate3d(0, ${totalY.toFixed(2)}px, 0) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) rotateZ(${totalRz.toFixed(2)}deg) scale(${s.scale.toFixed(4)})`
    if (sheenRef.current) {
      sheenRef.current.setAttribute('transform', `translate(${s.sheenX.toFixed(1)}, 0)`)
    }
  }

  // Spring instance driving pose transitions & interactive 3D pointer tilt
  useEffect(() => {
    const initial: PoseVec = {
      y: 0,
      scale: 1,
      rx: rotateX,
      ry: rotateY,
      rz: tilt,
      sheenX: 0,
    }
    springValRef.current = { ...initial }
    applyComposeTransform()

    const sp = createSpring(initial, { tension: 210, friction: 21 }, (v) => {
      springValRef.current = v
      applyComposeTransform()
    })
    spRef.current = sp
    return () => sp.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Smoothly animate to updated resting pose props when parent changes tilt/angle
  useEffect(() => {
    if (!hoveredRef.current) {
      spRef.current?.set({
        y: 0,
        scale: 1,
        rx: rotateX,
        ry: rotateY,
        rz: tilt,
        sheenX: 0,
      })
    }
  }, [tilt, rotateY, rotateX])

  // Viewport-gated continuous organic levitation + scroll-driven parallax
  useEffect(() => {
    if (prefersReducedMotion() || (!float && parallax === 0)) return
    const host = outerRef.current
    if (!host) return

    let inView = false
    let rafId = 0
    let targetScrollY = 0

    const updateScrollTarget = () => {
      if (parallax === 0 || !host) return
      const rect = host.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const centerProgress = ((rect.top + rect.height * 0.5) / vh - 0.5) * 2 // -1 .. +1
      const clamped = Math.max(-1.15, Math.min(1.15, centerProgress))
      targetScrollY = clamped * parallax
    }

    const loop = (now: number) => {
      if (!inView) {
        rafId = 0
        return
      }
      const t = now * 0.001
      if (float) {
        const dampFactor = hoveredRef.current ? 0.35 : 1
        floatOffsetRef.current.y = Math.sin(t * 1.45 + floatPhase) * 6.5 * dampFactor
        floatOffsetRef.current.rz = Math.cos(t * 1.08 + floatPhase) * 0.85 * dampFactor
      }
      if (parallax !== 0) {
        scrollOffsetRef.current += (targetScrollY - scrollOffsetRef.current) * 0.1
      }
      applyComposeTransform()
      rafId = requestAnimationFrame(loop)
    }

    const onScroll = () => {
      if (!inView) return
      updateScrollTarget()
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inView = entry.isIntersecting
        if (inView) {
          updateScrollTarget()
          if (!rafId) rafId = requestAnimationFrame(loop)
        } else if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { rootMargin: '120px 0px' },
    )

    io.observe(host)
    if (parallax !== 0) {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
    }

    return () => {
      io.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      if (parallax !== 0) {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [float, floatPhase, parallax])

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || !canHover() || prefersReducedMotion()) return
    const el = outerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width < 10 || rect.height < 10) return

    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 // -1 .. +1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2 // -1 .. +1
    hoveredRef.current = true

    // Gently straighten 55% of resting tilt for effortless reading + add live 3D cursor tracking
    spRef.current?.set({
      y: -10,
      scale: 1.034,
      rx: rotateX * 0.4 - ny * 7.5,
      ry: rotateY * 0.4 + nx * 9.5,
      rz: tilt * 0.45 + nx * 1.4,
      sheenX: nx * 36,
    })
  }

  const handlePointerLeave = () => {
    if (!interactive) return
    hoveredRef.current = false
    spRef.current?.set({
      y: 0,
      scale: 1,
      rx: rotateX,
      ry: rotateY,
      rz: tilt,
      sheenX: 0,
    })
  }

  return (
    <div
      ref={outerRef}
      onClick={onClick}
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick()
        }
      }}
      className={`group relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div ref={rigRef} className="relative will-change-transform">
        {/* Ambient Studio Sky Halo Behind Elevated Phone */}
        {elevated && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 -z-10 rounded-[3.2rem] bg-linear-to-b from-[#38bdf8]/30 via-[#0ea5e9]/16 to-transparent blur-2xl"
          />
        )}

        <div
          className={`relative aspect-[533/1138] w-full ${
            elevated
              ? 'drop-shadow-[0_32px_56px_rgba(2,6,23,0.35)] drop-shadow-[0_10px_22px_rgba(2,6,23,0.22)]'
              : 'drop-shadow-[0_22px_40px_rgba(2,6,23,0.27)] drop-shadow-[0_7px_15px_rgba(2,6,23,0.16)]'
          }`}
        >
          {/* Active OLED Display Viewport (473 x 1078 inside 533 x 1138) */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: '5.6285%',
              top: '2.6362%',
              width: '88.7430%',
              height: '94.7276%',
              borderRadius: '12.05% / 5.29%',
              background: 'linear-gradient(180deg, #BCD9FE 0%, #BFDCFF 14%, #E6F1FF 100%)',
            }}
          >
            {/* Outgoing screen during smooth cross-fade */}
            {prevSrc && (
              <img
                src={prevSrc}
                alt=""
                aria-hidden="true"
                draggable={false}
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  width: '100%',
                  height: '94.9907%',
                }}
                className="block object-cover"
              />
            )}

            {/* Active 473 x 1024 App Capture seated cleanly beneath the 54-unit iOS Status Bar */}
            <img
              key={displaySrc}
              src={displaySrc}
              alt={alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '100%',
                height: '94.9907%',
              }}
              className={`block object-cover ${
                fadeEntering ? 'animate-[phoneScreenCrossfade_360ms_cubic-bezier(0.22,1,0.36,1)_forwards]' : ''
              }`}
            />
          </div>

          {/* Photorealistic Space Black Titanium Hardware Chassis & Dynamic Island Overlay */}
          <svg
            viewBox="0 0 533 1138"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              {/* Anodized Space Black Titanium Diagonal Body Gradient */}
              <linearGradient id={`ti-body-${uid}`} x1="0" y1="0" x2="533" y2="1138" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#525b6d" />
                <stop offset="14%" stopColor="#262b35" />
                <stop offset="36%" stopColor="#12141a" />
                <stop offset="68%" stopColor="#090a0e" />
                <stop offset="88%" stopColor="#181c24" />
                <stop offset="100%" stopColor="#384050" />
              </linearGradient>

              {/* Outer Metallic Specular Rim Highlight */}
              <linearGradient id={`ti-rim-${uid}`} x1="20" y1="10" x2="510" y2="1128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9aa5b8" stopOpacity="0.88" />
                <stop offset="22%" stopColor="#4c5565" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#151820" stopOpacity="0.4" />
                <stop offset="82%" stopColor="#2c3545" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.5" />
              </linearGradient>

              {/* Diamond-Cut Inner CNC Chamfer between Titanium Rail and Ceramic Shield Glass */}
              <linearGradient id={`ti-chamfer-${uid}`} x1="510" y1="20" x2="25" y2="1115" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#687387" stopOpacity="0.55" />
                <stop offset="45%" stopColor="#111319" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#4f596b" stopOpacity="0.48" />
              </linearGradient>

              {/* Cylindrical 3D Side Button Shading */}
              <linearGradient id={`ti-btn-v-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#566073" />
                <stop offset="18%" stopColor="#2a303b" />
                <stop offset="55%" stopColor="#0e1015" />
                <stop offset="85%" stopColor="#232833" />
                <stop offset="100%" stopColor="#495264" />
              </linearGradient>

              {/* Sapphire Front Camera Lens Optical Multi-Coating */}
              <radialGradient id={`cam-lens-${uid}`} cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                <stop offset="42%" stopColor="#1e3a8a" stopOpacity="0.55" />
                <stop offset="78%" stopColor="#070b14" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#030508" />
              </radialGradient>

              {/* Subtle Diagonal Studio Softbox Glass Reflection */}
              <linearGradient id={`glass-sheen-${uid}`} x1="30" y1="25" x2="365" y2="560" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.17" />
                <stop offset="36%" stopColor="#ffffff" stopOpacity="0.05" />
                <stop offset="68%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              <clipPath id={`screen-clip-${uid}`}>
                <path d={SCREEN_APERTURE_PATH} />
              </clipPath>

              <clipPath id={`ti-clip-${uid}`}>
                <path d={TITANIUM_BAND_PATH} clipRule="evenodd" />
              </clipPath>
            </defs>

            {/* 1. Sculpted 3D Hardware Side Buttons */}
            <g>
              <rect x="2" y="198" width="5.5" height="38" rx="2.4" fill={`url(#ti-btn-v-${uid})`} stroke="#3b4352" strokeWidth="0.6" />
              <rect x="2" y="268" width="5.5" height="74" rx="2.4" fill={`url(#ti-btn-v-${uid})`} stroke="#3b4352" strokeWidth="0.6" />
              <rect x="2" y="360" width="5.5" height="74" rx="2.4" fill={`url(#ti-btn-v-${uid})`} stroke="#3b4352" strokeWidth="0.6" />
              <rect x="525.5" y="294" width="5.5" height="108" rx="2.4" fill={`url(#ti-btn-v-${uid})`} stroke="#3b4352" strokeWidth="0.6" />
              <rect x="525.5" y="668" width="4.2" height="78" rx="1.8" fill="#171a22" stroke="#363e4d" strokeWidth="0.6" />
            </g>

            {/* 2. Native iOS Status Bar + Dynamic Island + Interactive Glass Reflection */}
            <g clipPath={`url(#screen-clip-${uid})`}>
              <text
                x="108"
                y="66"
                textAnchor="middle"
                fill="#0c1220"
                fontFamily="Onest, -apple-system, BlinkMacSystemFont, sans-serif"
                fontSize="20.5"
                fontWeight="700"
                letterSpacing="-0.4"
              >
                9:41
              </text>

              {/* Center Apple Dynamic Island Pill */}
              <rect x="199.5" y="41.5" width="134" height="35" rx="17.5" fill="#040507" />
              <rect
                x="200"
                y="42"
                width="133"
                height="34"
                rx="17"
                stroke="#ffffff"
                strokeOpacity="0.08"
                strokeWidth="0.9"
              />

              {/* TrueDepth IR Module */}
              <circle cx="226" cy="59" r="6.2" fill="#0b0e15" />
              <circle cx="226" cy="59" r="3.2" fill="#131826" />

              {/* Sapphire Front Camera Lens */}
              <circle cx="312.5" cy="59" r="8.2" fill="#0c1018" stroke="#1b2232" strokeWidth="0.8" />
              <circle cx="312.5" cy="59" r="5.5" fill={`url(#cam-lens-${uid})`} />
              <circle cx="310.7" cy="57.2" r="1.45" fill="#bae6fd" fillOpacity="0.88" />
              <circle cx="314.3" cy="60.9" r="0.85" fill="#38bdf8" fillOpacity="0.55" />

              {/* Cellular + Wi-Fi + Battery */}
              <g fill="#0c1220">
                <rect x="366" y="61" width="3.4" height="5.5" rx="1.2" />
                <rect x="371.6" y="58" width="3.4" height="8.5" rx="1.2" />
                <rect x="377.2" y="54.8" width="3.4" height="11.7" rx="1.2" />
                <rect x="382.8" y="51.5" width="3.4" height="15" rx="1.2" />

                <path d="M406.5 64.2a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1Z" />
                <path
                  d="M401.6 61.1a6.9 6.9 0 0 1 9.8 0"
                  stroke="#0c1220"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M398.1 57.5a11.8 11.8 0 0 1 16.8 0"
                  stroke="#0c1220"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />

                <rect
                  x="422.5"
                  y="52.5"
                  width="26"
                  height="13.2"
                  rx="3.8"
                  fill="none"
                  stroke="#0c1220"
                  strokeOpacity="0.42"
                  strokeWidth="1.4"
                />
                <rect x="424.7" y="54.7" width="19.8" height="8.8" rx="2.1" />
                <path d="M450.2 56.7c1.1 0.35 1.8 1.25 1.8 2.4s-0.7 2.05-1.8 2.4v-4.8Z" fillOpacity="0.45" />
              </g>

              {/* Dynamic Studio Softbox Glass Specular Reflection */}
              <path ref={sheenRef} d="M-10 31 H425 L165 655 H-10 Z" fill={`url(#glass-sheen-${uid})`} />

              {/* iOS Home Indicator Pill */}
              <rect x="192.5" y="1095" width="148" height="4.8" rx="2.4" fill="#0f172a" fillOpacity="0.22" />
            </g>

            {/* 3. Pitch-Black Ceramic Shield Glass Bezel */}
            <path d={GLASS_BEZEL_PATH} fill="#040508" fillRule="evenodd" />

            {/* Ultra-fine OLED Aperture Edge Catchlight */}
            <path d={SCREEN_APERTURE_PATH} stroke="#ffffff" strokeOpacity="0.11" strokeWidth="1" />

            {/* 4. Brushed Space Black Titanium Outer Chassis Band */}
            <path d={TITANIUM_BAND_PATH} fill={`url(#ti-body-${uid})`} fillRule="evenodd" />

            {/* Dielectric Antenna Isolation Bands */}
            <g clipPath={`url(#ti-clip-${uid})`} fill="#050608" fillOpacity="0.82">
              <rect x="5" y="132" width="14" height="3.6" />
              <rect x="514" y="132" width="14" height="3.6" />
              <rect x="5" y="998" width="14" height="3.6" />
              <rect x="514" y="998" width="14" height="3.6" />
              <rect x="418" y="4" width="3.6" height="12" />
              <rect x="111" y="1122" width="3.6" height="12" />
            </g>

            {/* Recessed Top Acoustic Speaker Micro-Slit */}
            <rect
              x="224.5"
              y="17.5"
              width="84"
              height="4.2"
              rx="2.1"
              fill="#11141c"
              stroke="#272d3a"
              strokeWidth="0.7"
            />

            {/* 5. CNC Diamond-Cut Inner Chamfer & Outer Metallic Rim Highlights */}
            <path
              d={roundedRectPath(14.5, 13.5, 504, 1111, 74.5, false)}
              stroke={`url(#ti-chamfer-${uid})`}
              strokeWidth="1.25"
            />
            <path
              d={roundedRectPath(7.75, 6.75, 517.5, 1124.5, 81.25, false)}
              stroke={`url(#ti-rim-${uid})`}
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
