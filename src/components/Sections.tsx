import { useEffect, useRef, type ReactNode } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { GOOGLE_PLAY_URL, SOCIAL_URLS } from '../lib/constants'
import { scrollToSection } from '../lib/scroll'
import { canHover, createSpring, prefersReducedMotion, type SpringInstance } from '../lib/spring'
import { ArrowRightIcon, ArrowUpRightIcon, CandlesIcon, CircleDotIcon, GlobeIcon, LogoMark, XIcon } from './Icons'
import { PhoneFrame } from './PhoneFrame'
import { Eyebrow, LineReveal, PillButton, Reveal, TagChip, WordReveal } from './Primitives'

/* ============================================================================
   3) About Section (#about — Open 2-column layout with giant left background globe)
   ============================================================================ */
function SocialChip({
  label,
  href,
  onClick,
  accent = false,
  children,
}: {
  label: string
  href: string
  onClick?: () => void
  accent?: boolean
  children: ReactNode
}) {
  const iconRef = useRef<HTMLSpanElement>(null)
  const spRef = useRef<SpringInstance<{ scale: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ scale: 1 }, { tension: 350, friction: 16 }, (v) => {
      if (iconRef.current) iconRef.current.style.transform = `scale(${v.scale})`
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={label}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      onMouseEnter={() => canHover() && spRef.current?.set({ scale: 1.18 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ scale: 1 })}
      className={`grid size-9 place-items-center rounded-full text-sm transition-colors ${
        accent ? 'bg-accent text-ink' : 'bg-[#f0f7fe] text-[#111111]'
      }`}
    >
      <span ref={iconRef} className="inline-flex will-change-transform">
        {children}
      </span>
    </a>
  )
}

export function AboutSection({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  return (
    <section id="about" className="bg-white">
      <div className="shell grid grid-cols-1 items-center gap-9 px-4 py-14 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-2 lg:py-28">
        {/* Left Column: Staggered 3D Angled & Levitating Duo of Real AMSter-Trade App Screens */}
        <div className="relative flex flex-col items-center justify-center py-6 sm:py-8 lg:items-start">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-tr from-[#C8DFFC]/55 via-[#bae6fd]/35 to-transparent blur-3xl sm:h-96 sm:w-96"
          />

          <Reveal ready={ready} y={28} className="relative z-10 flex items-center justify-center px-3 py-4 sm:px-6">
            {/* Back Left Angled Screen: Portefeuille Simulation */}
            <div className="relative z-10 w-[9rem] -translate-x-2 translate-y-5 transition-[z-index] duration-300 hover:z-30 sm:w-[11.75rem] sm:-translate-x-4 lg:w-[12.5rem]">
              <PhoneFrame
                src="./screens/wallet.png"
                alt="Portefeuille virtuel AMSter-Trade"
                tilt={-9.5}
                rotateY={14}
                rotateX={4}
                float
                floatPhase={0}
                parallax={-16}
                onClick={() => onOpenFeature('wallet-10k-card')}
              />
            </div>

            {/* Front Right Counter-Tilted Screen: Accueil & Explorateur */}
            <div className="relative z-20 -ml-6 w-[10rem] -translate-y-3 sm:-ml-9 sm:w-[13rem] lg:w-[13.75rem]">
              <PhoneFrame
                src="./screens/home-dashboard.png"
                alt="Accueil et explorateur de marchés AMSter-Trade"
                elevated
                tilt={5}
                rotateY={-12}
                rotateX={3.5}
                float
                floatPhase={2.2}
                parallax={16}
                onClick={() => onOpenFeature('simulator-overview')}
              />
            </div>
          </Reveal>

          <Reveal ready={ready} y={12} delay={120} className="relative z-10 mt-6 flex items-center gap-2.5">
            <GlobeIcon className="shrink-0 text-xl text-accent-deep" />
            <span className="max-w-[21rem] text-xs leading-[1.45] text-[#111111]/68 sm:text-sm">
              Survolez ou cliquez sur un écran : explorateur multi-actifs et portefeuille démo en direct.
            </span>
          </Reveal>
        </div>

        {/* Right Column: Editorial WordReveal + Footer Strip */}
        <div className="flex flex-col gap-8 sm:gap-10">
          <WordReveal
            ready={ready}
            lead="AMSter-Trade réunit dans un simulateur éducatif 100 % virtuel"
            muted="34 styles de graphiques Pro, 10 outils quantitatifs d'analyse IA, le compagnon vocal 3D Jardel et un capital démo rechargeable de 10 000 $."
            className="text-[1.35rem] font-medium leading-[1.35] tracking-[-0.01em] text-[#111111] sm:text-3xl"
          />

          <Reveal
            ready={ready}
            y={12}
            delay={200}
            className="flex flex-wrap items-end justify-between gap-5 border-t border-line pt-6 sm:gap-6"
          >
            <div className="flex flex-col gap-3">
              <span className="text-sm text-[#111111]/45">Communauté &amp; Apprentissage</span>
              <div className="flex items-center gap-2">
                <SocialChip label="X / Twitter" href={SOCIAL_URLS.twitter} accent>
                  <XIcon />
                </SocialChip>
                <SocialChip
                  label="Graphiques Éducatifs (34 Styles)"
                  href="#markets"
                  onClick={() => scrollToSection('markets')}
                >
                  <CandlesIcon />
                </SocialChip>
                <SocialChip
                  label="Écosystème IA & Jardel 3D"
                  href="#ecosystem"
                  onClick={() => scrollToSection('ecosystem')}
                >
                  <CircleDotIcon />
                </SocialChip>
              </div>
            </div>

            <PillButton variant="outline" withArrow arrow="right" onClick={() => onOpenFeature('simulator-overview')}>
              Tester le simulateur
            </PillButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
   4) CreateBand (4 Large Clickable Pills -> Google Play: Apprendre | Simuler | → | Maîtriser)
   ============================================================================ */
function CreatePillTile({
  variant,
  ariaLabel,
  children,
}: {
  variant: 'light' | 'accent' | 'dark' | 'ghost'
  ariaLabel?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const spRef = useRef<SpringInstance<{ scale: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ scale: 1 }, { tension: 300, friction: 20 }, (v) => {
      if (ref.current) ref.current.style.transform = `scale(${v.scale})`
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  const classes =
    variant === 'light'
      ? 'border border-[#e2effb] bg-[#f0f7fe] text-[#111111] text-2xl sm:text-3xl lg:text-4xl hover:border-accent'
      : variant === 'accent'
        ? 'bg-linear-to-br from-[#bae6fd] via-[#38bdf8] to-[#0ea5e9] text-ink text-2xl sm:text-3xl lg:text-4xl'
        : variant === 'dark'
          ? 'bg-ink text-accent text-3xl sm:text-4xl lg:text-5xl'
          : 'bg-[#e0f2fe]/55 text-[#111111]/45 hover:text-[#111111] text-2xl sm:text-3xl lg:text-4xl'

  return (
    <a
      ref={ref}
      href={GOOGLE_PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? `${ariaLabel} — Google Play` : undefined}
      onMouseEnter={() => canHover() && spRef.current?.set({ scale: 1.03 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ scale: 1 })}
      className={`grid h-[4.5rem] w-full cursor-pointer select-none place-items-center rounded-full font-medium transition-colors will-change-transform sm:h-32 lg:h-40 ${classes}`}
    >
      {children}
    </a>
  )
}

export function CreateBand({ ready }: { ready: boolean }) {
  return (
    <section aria-label="Apprendre, Simuler, Maîtriser" className="bg-white">
      <ul className="shell flex flex-col gap-2.5 px-4 py-6 sm:flex-row sm:gap-4 sm:px-8 sm:py-10">
        <li className="flex-1">
          <Reveal ready={ready} y={28} tension={200} friction={22} delay={0}>
            <CreatePillTile variant="light">Apprendre</CreatePillTile>
          </Reveal>
        </li>
        <li className="flex-1">
          <Reveal ready={ready} y={28} tension={200} friction={22} delay={120}>
            <CreatePillTile variant="accent">Simuler</CreatePillTile>
          </Reveal>
        </li>
        <li className="flex-1">
          <Reveal ready={ready} y={28} tension={200} friction={22} delay={240}>
            <CreatePillTile variant="dark" ariaLabel="vers">
              <ArrowRightIcon />
            </CreatePillTile>
          </Reveal>
        </li>
        <li className="flex-1">
          <Reveal ready={ready} y={28} tension={200} friction={22} delay={360}>
            <CreatePillTile variant="ghost">Maîtriser</CreatePillTile>
          </Reveal>
        </li>
      </ul>
    </section>
  )
}

/* ============================================================================
   5) Simulated Markets Showcase (#markets — kept 100% intact on Home)
   ============================================================================ */
const MARKET_CARDS: {
  slug: FeatureSlug
  meta: string
  title: string
  desc: string
  tags: readonly string[]
}[] = [
  {
    slug: 'terminal-34-styles',
    meta: 'Terminal Graphique Pro — 9 Timeframes (1m → 1M)',
    title: '34 Styles Graphiques & Multi-Chart (2 à 8)',
    desc: 'Bougies, Heikin Ashi, Renko, SMC, SuperTrend AI, Volume Profile HD, Footprint, CVD, suite Fibonacci/Gann et Bar Replay bougie par bougie.',
    tags: ['34 Visualisations', '100+ Outils & Calques', '2 à 8 Vues Sync'],
  },
  {
    slug: 'orders-long-short',
    meta: 'Passage d’Ordres — Surveillance Continue',
    title: 'Ordres Long / Short (0x–100x) & TP / SL',
    desc: 'Ordres au marché ou limites en USD, USDT et EUR, levier réglable 0x–100x, calcul Risque/Rendement, PnL en arrière-plan et cartes ShareTrade.',
    tags: ['Levier 0x à 100x', 'TP / SL & Liquidations', 'USD • USDT • EUR'],
  },
  {
    slug: 'explorer-live-news',
    meta: 'Explorateur en Direct — WebSocket + Simulateur',
    title: 'Multi-Marchés & Actualités en Direct',
    desc: 'Filtres Favoris, Crypto, Forex, Actions et Matières premières, fiches détaillées par actif et agrégateur de news Crypto, Bourse, Macro & IA.',
    tags: ['Crypto • Forex • Actions', 'Matières Premières', 'News & Read Later'],
  },
  {
    slug: 'wallet-10k-card',
    meta: 'Portefeuille Virtuel — Gestion & Rapports',
    title: 'Capital Démo 10 000 $ & Ma AMSter-Carte 3D',
    desc: 'Suivi temps réel de la marge libre et du PnL, rechargement instantané sous 10 000 $, export CSV/JSON et carte 3D holographique évolutive.',
    tags: ['Capital 10 000 $', 'Recharge & Reset 1 Clic', 'Export CSV / JSON'],
  },
]

function MarketCard({
  card,
  onOpenFeature,
}: {
  card: (typeof MARKET_CARDS)[number]
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  const cardRef = useRef<HTMLElement>(null)
  const badgeRef = useRef<HTMLSpanElement>(null)
  const cardSp = useRef<SpringInstance<{ y: number; scale: number }> | null>(null)
  const badgeSp = useRef<SpringInstance<{ rot: number; scale: number }> | null>(null)

  useEffect(() => {
    const cSp = createSpring({ y: 0, scale: 1 }, { tension: 260, friction: 22 }, (v) => {
      if (cardRef.current) cardRef.current.style.transform = `translateY(${v.y}px) scale(${v.scale})`
    })
    const bSp = createSpring({ rot: 0, scale: 1 }, { tension: 300, friction: 18 }, (v) => {
      if (badgeRef.current) badgeRef.current.style.transform = `rotate(${v.rot}deg) scale(${v.scale})`
    })
    cardSp.current = cSp
    badgeSp.current = bSp
    return () => {
      cSp.stop()
      bSp.stop()
    }
  }, [])

  return (
    <a
      href={`#/detail/${card.slug}`}
      onClick={(e) => {
        e.preventDefault()
        onOpenFeature(card.slug)
      }}
      onMouseEnter={() => {
        if (!canHover()) return
        cardSp.current?.set({ y: -8, scale: 1.012 })
        badgeSp.current?.set({ rot: 45, scale: 1.08 })
      }}
      onMouseLeave={() => {
        if (!canHover()) return
        cardSp.current?.set({ y: 0, scale: 1 })
        badgeSp.current?.set({ rot: 0, scale: 1 })
      }}
      className="block"
    >
      <article
        ref={cardRef}
        className="relative flex min-h-[21rem] flex-col justify-between gap-5 overflow-hidden rounded-[1.5rem] bg-ink p-5 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.05)] will-change-transform sm:min-h-[26rem] sm:rounded-card sm:p-8"
      >
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.025em] text-white/45 sm:text-xs">{card.meta}</span>
          <span
            ref={badgeRef}
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/14 text-base text-[#7dd3fc] ring-1 ring-accent/28 will-change-transform sm:size-11 sm:text-lg"
          >
            <ArrowUpRightIcon />
          </span>
        </div>

        {/* Center Brand Watermark: non-overlapping flex slot on mobile, centered overlay on sm+ */}
        <div
          aria-hidden="true"
          className="pointer-events-none my-auto flex items-center justify-center py-2 sm:absolute sm:inset-0 sm:my-0 sm:grid sm:place-items-center sm:py-0"
        >
          <span className="inline-flex items-start gap-0.5">
            <LogoMark className="text-[3.5rem] text-white/90 sm:text-[4.5rem]" />
            <span className="text-xs leading-none text-accent">®</span>
          </span>
        </div>

        <div className="relative z-10 flex flex-col">
          <h3 className="text-xl font-medium tracking-[-0.01em] text-white sm:text-3xl">{card.title}</h3>
          <p className="mt-2 max-w-[30rem] text-xs leading-[1.5] text-white/55 sm:text-sm sm:leading-[1.45]">
            {card.desc}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {card.tags.map((t) => (
              <TagChip key={t}>{t}</TagChip>
            ))}
          </div>
        </div>
      </article>
    </a>
  )
}

export function MarketsSection({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  return (
    <section id="markets" className="bg-white">
      <div className="shell px-4 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20 lg:pb-28">
        <div className="mb-9 flex flex-col items-center text-center sm:mb-14">
          <Reveal ready={ready} y={12}>
            <Eyebrow bordered>Simulateur Multi-Actifs · Fonds Virtuels</Eyebrow>
          </Reveal>
          <LineReveal
            as="h2"
            ready={ready}
            delay={120}
            text="Marchés simulés"
            className="mt-4 w-fit text-3xl font-semibold tracking-[-0.02em] text-[#111111] sm:mt-5 sm:text-5xl"
          />
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {MARKET_CARDS.map((card, i) => (
            <li key={card.title}>
              <Reveal ready={ready} y={48} tension={180} friction={26} delay={i * 90}>
                <MarketCard card={card} onOpenFeature={onOpenFeature} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ============================================================================
   6) Simulator Features (#features)
   ============================================================================ */
const FEATURE_ROWS: {
  idx: string
  slug: FeatureSlug
  title: string
  desc: string
}[] = [
  {
    idx: '01',
    slug: 'terminal-34-styles',
    title: 'Terminal Pro : 34 Styles, 100+ Outils & Bar Replay',
    desc: 'SMC, SuperTrend AI, Footprint, CVD, suite Fibonacci/Gann et 2 à 8 graphiques synchronisés.',
  },
  {
    idx: '02',
    slug: 'ai-quant-suite',
    title: 'Suite de 10 Outils IA, Screener & Backtesting',
    desc: 'IA Prédictive, Signaux TP/SL, Heatmap de Liquidation, Dark Pool, What-If & Matrice de Corrélation.',
  },
  {
    idx: '03',
    slug: 'orders-long-short',
    title: 'Ordres Long / Short (0x–100x) & Capital 10 000 $',
    desc: 'Exécution TP/SL continue en arrière-plan, recharge instantanée et exports CSV / JSON.',
  },
  {
    idx: '04',
    slug: 'jardel-3d-guides',
    title: 'Compagnon 3D « Jardel » & Guides Interactifs 60 FPS',
    desc: 'Robot 3D vocal omniscient, découpe Spotlight, main 3D animée et Hub de tutoriels par page.',
  },
  {
    idx: '05',
    slug: 'amster-card-rewards',
    title: 'Ma AMSter-Carte 3D, Trophées XP & News en Direct',
    desc: 'Carte holographique évolutive, Winrate %, défis, parrainage et flux d’actualités financières.',
  },
  {
    idx: '06',
    slug: 'security-11-settings',
    title: 'VaultSplash, Biométrie, PIN & 11 Modules Paramètres',
    desc: 'Sync cloud Firestore, PIN 4 chiffres, 5 devises (USD, EUR, GBP, CHF, XOF) et tickets AT-XXXX.',
  },
]

function FeatureRow({
  item,
  onOpenFeature,
}: {
  item: (typeof FEATURE_ROWS)[number]
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  const rowRef = useRef<HTMLAnchorElement>(null)
  const badgeRef = useRef<HTMLSpanElement>(null)
  const spRef = useRef<SpringInstance<{ alpha: number; pl: number; pr: number; bx: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ alpha: 0, pl: 1.5, pr: 1.5, bx: 0 }, { tension: 280, friction: 26 }, (v) => {
      if (rowRef.current) {
        rowRef.current.style.backgroundColor = `rgba(226, 240, 252, ${Math.max(0, Math.min(1, v.alpha))})`
        if (window.innerWidth >= 640) {
          rowRef.current.style.paddingLeft = `${v.pl}rem`
          rowRef.current.style.paddingRight = `${v.pr}rem`
        } else {
          rowRef.current.style.removeProperty('padding-left')
          rowRef.current.style.removeProperty('padding-right')
        }
      }
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translateX(${v.bx}px)`
      }
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  return (
    <a
      ref={rowRef}
      href={`#/detail/${item.slug}`}
      onClick={(e) => {
        e.preventDefault()
        onOpenFeature(item.slug)
      }}
      onMouseEnter={() => canHover() && spRef.current?.set({ alpha: 1, pl: 2, pr: 1.25, bx: 5 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ alpha: 0, pl: 1.5, pr: 1.5, bx: 0 })}
      className="flex items-center gap-3 rounded-card-sm px-2 py-5 sm:gap-6 sm:px-6 sm:py-8"
    >
      <span className="w-6 shrink-0 text-xs font-semibold text-accent-deep sm:w-10 sm:text-sm">{item.idx}</span>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-medium tracking-[-0.01em] text-[#111111] sm:text-3xl md:text-4xl">
          {item.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#111111]/55 lg:hidden">{item.desc}</p>
      </div>
      <p className="hidden max-w-[22rem] text-sm leading-[1.45] text-[#111111]/55 lg:block">{item.desc}</p>
      <span
        ref={badgeRef}
        aria-hidden="true"
        className="grid size-9.5 shrink-0 place-items-center rounded-full bg-ink text-sm text-accent will-change-transform sm:size-12 sm:text-lg"
      >
        <ArrowUpRightIcon />
      </span>
    </a>
  )
}

export function FeaturesSection({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  return (
    <section id="features" className="bg-white">
      <div className="shell px-4 py-14 sm:px-8 sm:py-20 lg:py-28">
        <Reveal ready={ready} y={12}>
          <Eyebrow>Fonctionnalités du Simulateur</Eyebrow>
        </Reveal>

        <LineReveal
          as="h2"
          ready={ready}
          delay={120}
          text="Conçu pour apprendre sans risque"
          className="mt-4 mb-8 max-w-[18ch] text-3xl font-semibold tracking-[-0.02em] text-[#111111] sm:mt-5 sm:mb-14 sm:text-5xl"
        />

        <ul className="divide-y divide-line">
          {FEATURE_ROWS.map((item, i) => (
            <li key={item.idx}>
              <Reveal ready={ready} y={24} tension={200} friction={24} delay={i * 80}>
                <FeatureRow item={item} onOpenFeature={onOpenFeature} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ============================================================================
   7) Stats Section (#stats — kept 100% intact on Home)
   ============================================================================ */
const STATS = [
  { prefix: '', target: 100, suffix: '+', label: 'Indicateurs, motifs chartistes & outils Pro' },
  { prefix: '', target: 34, suffix: '', label: 'Styles graphiques (SMC, Footprint, CVD, IA)' },
  { prefix: '', target: 10, suffix: '', label: 'Outils quantitatifs & moteurs d’analyse IA' },
  { prefix: '', target: 10, suffix: 'K$', label: 'Capital démo virtuel rechargeable à volonté' },
] as const

export function StatsSection({ ready }: { ready: boolean }) {
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (prefersReducedMotion()) {
      STATS.forEach((s, i) => {
        const el = numRefs.current[i]
        if (el) el.textContent = String(s.target)
      })
      return
    }

    let lastRun = 0
    let pendingTimer = 0

    const compute = () => {
      lastRun = performance.now()
      const vh = window.innerHeight
      STATS.forEach((s, i) => {
        const el = numRefs.current[i]
        if (!el) return
        const rect = el.getBoundingClientRect()
        const startTop = vh
        const endTop = (vh - rect.height) / 2
        const dist = Math.max(1, startTop - endTop)
        const progress = Math.min(1, Math.max(0, (startTop - rect.top) / dist))
        const val = String(Math.round(progress * s.target))
        if (el.textContent !== val) el.textContent = val
      })
    }

    const onScroll = () => {
      const now = performance.now()
      const elapsed = now - lastRun
      if (elapsed >= 30) {
        if (pendingTimer) {
          window.clearTimeout(pendingTimer)
          pendingTimer = 0
        }
        compute()
      } else if (!pendingTimer) {
        pendingTimer = window.setTimeout(() => {
          pendingTimer = 0
          compute()
        }, 30 - elapsed)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    compute()

    return () => {
      if (pendingTimer) window.clearTimeout(pendingTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="stats" aria-label="Le simulateur AMSter-Trade en chiffres" className="bg-white">
      <div className="shell px-4 pb-14 sm:px-8 sm:pb-20 lg:pb-28">
        <Reveal ready={ready} y={40} scale={0.99} tension={180} friction={26}>
          <div className="rounded-[1.5rem] bg-ink px-5 py-10 text-white sm:rounded-card sm:px-8 sm:py-16 md:px-16">
            <Reveal ready={ready} y={12}>
              <Eyebrow tone="light">Le simulateur en chiffres</Eyebrow>
            </Reveal>

            <LineReveal
              as="h2"
              ready={ready}
              delay={120}
              text="L'apprentissage du trading, mesuré sans aucun risque financier."
              className="mt-4 max-w-[22ch] text-2xl font-medium leading-[1.2] tracking-[-0.01em] sm:text-3xl md:text-4xl"
            />

            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-14 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
              {STATS.map((s, i) => (
                <li key={s.label}>
                  <Reveal ready={ready} y={20} tension={200} friction={24} delay={i * 90}>
                    <div className="text-[2.25rem] font-semibold leading-none tracking-[-0.02em] text-white sm:text-6xl md:text-7xl">
                      {s.prefix && <span className="text-accent">{s.prefix}</span>}
                      <span
                        ref={(el) => {
                          numRefs.current[i] = el
                        }}
                        className="tabular-nums"
                      >
                        0
                      </span>
                      <span className="text-accent">{s.suffix}</span>
                    </div>
                    <p className="mt-2 text-xs leading-snug text-white/55 sm:mt-3 sm:text-sm">{s.label}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
