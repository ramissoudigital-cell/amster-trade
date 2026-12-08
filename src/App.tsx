import { useCallback, useEffect, useRef, useState } from 'react'
import { AppScreensShowcase } from './components/AppScreensShowcase'
import { EcosystemSection } from './components/EcosystemSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { NavMenu } from './components/Overlays'
import { PageLoader } from './components/PageLoader'
import { PageTransition, type TransitionPhase } from './components/PageTransition'
import { AboutSection, CreateBand, FeaturesSection, MarketsSection, StatsSection } from './components/Sections'
import { SignalMapSection } from './components/SignalMapSection'
import { FEATURE_CATALOG, isValidFeatureSlug, type FeatureSlug } from './data/featureCatalog'
import { initAdaptiveGrid, initSmoothScroll, scrollToSection, scrollToTopImmediate } from './lib/scroll'
import { prefersReducedMotion } from './lib/spring'
import { FeatureDetailPage } from './pages/FeatureDetailPage'
import { PricingPage } from './pages/PricingPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TeamPage } from './pages/TeamPage'
import { TermsPage } from './pages/TermsPage'

export type PageRoute = 'home' | 'team' | 'privacy' | 'pricing' | 'terms' | 'detail'

const DETAIL_CURTAIN_LABELS: Record<FeatureSlug, string> = {
  'simulator-overview': 'Simulateur 100 % Virtuel',
  'terminal-34-styles': 'Terminal Pro • 34 Styles',
  'orders-long-short': 'Ordres Long / Short • 0x–100x',
  'explorer-live-news': 'Marchés & Actualités Direct',
  'wallet-10k-card': 'Portefeuille Virtuel 10 000 $',
  'ai-quant-suite': 'Suite des 10 Outils IA & Quant',
  'ai-predictions': 'Explication IA & Prévisions 4H',
  'ai-signals': 'Signaux IA • TP1 / TP2 / SL',
  'ai-scanner': 'Scanner Automatique • 540 Marchés',
  'ai-screener': 'Screener IA • Score /100',
  'ai-backtesting': 'Backtesting IA • Auto-Tune',
  'multi-asset-compare': 'Comparaison Multi-Actifs (2 à 6)',
  'jardel-3d-guides': 'Compagnon 3D « Jardel »',
  'amster-card-rewards': 'Ma AMSter-Carte 3D & XP',
  'security-11-settings': 'Sécurité PIN & 11 Paramètres',
  'plan-standard': 'AMSter+ Starter • $6.99',
  'plan-pro': 'AMSter+ Pro • $14.99',
  'plan-institutional': 'AMSter+ Elite • $24.99',
}

function getTransitionLabel(nextPage: PageRoute, nextSlug: FeatureSlug): string {
  switch (nextPage) {
    case 'home':
      return 'Accueil • AMSter-Trade'
    case 'team':
      return 'Leadership • AMSter-Trade'
    case 'pricing':
      return 'Abonnements AMSter+'
    case 'terms':
      return "Conditions d'Utilisation"
    case 'privacy':
      return 'Politique de Confidentialité'
    case 'detail':
      return DETAIL_CURTAIN_LABELS[nextSlug] || 'Détail Fonctionnalité'
  }
}

function parseStateFromHash(): { page: PageRoute; slug: FeatureSlug } {
  if (typeof window === 'undefined') return { page: 'home', slug: 'simulator-overview' }
  const h = window.location.hash.toLowerCase()
  if (h.startsWith('#/detail/')) {
    const raw = h.slice('#/detail/'.length)
    return {
      page: 'detail',
      slug: isValidFeatureSlug(raw) ? raw : 'simulator-overview',
    }
  }
  if (h === '#/leadership' || h === '#leadership' || h === '#/team' || h === '#team') {
    return { page: 'team', slug: 'simulator-overview' }
  }
  if (h === '#/privacy' || h === '#privacy') return { page: 'privacy', slug: 'simulator-overview' }
  if (h === '#/abonnement' || h === '#abonnement' || h === '#/pricing' || h === '#pricing') {
    return { page: 'pricing', slug: 'simulator-overview' }
  }
  if (h === '#/conditions' || h === '#conditions' || h === '#/terms' || h === '#terms') {
    return { page: 'terms', slug: 'simulator-overview' }
  }
  return { page: 'home', slug: 'simulator-overview' }
}

export default function App() {
  const initial = parseStateFromHash()
  const [ready, setReady] = useState(false)
  const [page, setPage] = useState<PageRoute>(initial.page)
  const [featureSlug, setFeatureSlug] = useState<FeatureSlug>(initial.slug)
  const [returnPage, setReturnPage] = useState<PageRoute>('home')
  const [homeVisited, setHomeVisited] = useState(() => initial.page === 'home')
  const [menuOpen, setMenuOpen] = useState(false)

  // Smooth Curtain Page Transition State
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle')
  const [transitionLabel, setTransitionLabel] = useState('')
  const [stageKey, setStageKey] = useState(0)
  const [homeRevealActive, setHomeRevealActive] = useState(false)

  const currentRef = useRef<{ page: PageRoute; slug: FeatureSlug }>({
    page: initial.page,
    slug: initial.slug,
  })
  currentRef.current = { page, slug: featureSlug }

  const timersRef = useRef<number[]>([])

  const clearTransitionTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => clearTransitionTimers, [clearTransitionTimers])

  useEffect(() => {
    const cleanupGrid = initAdaptiveGrid()
    const cleanupScroll = initSmoothScroll()
    return () => {
      cleanupGrid()
      cleanupScroll()
    }
  }, [])

  useEffect(() => {
    if (page === 'home') {
      setHomeVisited(true)
      const id = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
      return () => cancelAnimationFrame(id)
    }
  }, [page])

  const performRouteTransition = useCallback(
    (
      nextPage: PageRoute,
      nextSlug: FeatureSlug,
      options?: {
        targetHash?: string
        pushHistory?: boolean
        afterReveal?: () => void
      },
    ) => {
      const { page: curPage, slug: curSlug } = currentRef.current
      const isSameDestination =
        curPage === nextPage && (nextPage !== 'detail' || curSlug === nextSlug)

      if (isSameDestination) {
        if (options?.afterReveal) {
          options.afterReveal()
        } else {
          scrollToTopImmediate()
        }
        return
      }

      const applyStateSwap = () => {
        if (nextPage === 'detail' && curPage !== 'detail') {
          setReturnPage(curPage)
        }
        if (options?.pushHistory !== false && options?.targetHash) {
          if (window.location.hash !== options.targetHash) {
            window.history.pushState(null, '', options.targetHash)
          }
        }
        setFeatureSlug(nextSlug)
        setPage(nextPage)
        setStageKey((k) => k + 1)
        setHomeRevealActive(nextPage === 'home')
        scrollToTopImmediate()
      }

      setMenuOpen(false)

      if (prefersReducedMotion()) {
        clearTransitionTimers()
        setTransitionPhase('idle')
        applyStateSwap()
        options?.afterReveal?.()
        return
      }

      clearTransitionTimers()
      setTransitionLabel(getTransitionLabel(nextPage, nextSlug))
      setTransitionPhase('entering')

      const tSwap = window.setTimeout(() => {
        applyStateSwap()
        setTransitionPhase('holding')
      }, 280)

      const tExit = window.setTimeout(() => {
        setTransitionPhase('exiting')
        options?.afterReveal?.()
      }, 350)

      const tDone = window.setTimeout(() => {
        setTransitionPhase('idle')
        setHomeRevealActive(false)
      }, 780)

      timersRef.current = [tSwap, tExit, tDone]
    },
    [clearTransitionTimers],
  )

  useEffect(() => {
    const syncFromUrl = () => {
      const next = parseStateFromHash()
      performRouteTransition(next.page, next.slug, { pushHistory: false })
    }
    window.addEventListener('hashchange', syncFromUrl)
    window.addEventListener('popstate', syncFromUrl)
    return () => {
      window.removeEventListener('hashchange', syncFromUrl)
      window.removeEventListener('popstate', syncFromUrl)
    }
  }, [performRouteTransition])

  useEffect(() => {
    if (page === 'detail') {
      document.title = `${FEATURE_CATALOG[featureSlug].title} — AMSter-Trade`
    } else if (page === 'team') {
      document.title = 'Leadership — AMSter-Trade | Simulateur de Trading Virtuel'
    } else if (page === 'privacy') {
      document.title = 'Politique de Confidentialité — AMSter-Trade (14 Articles)'
    } else if (page === 'pricing') {
      document.title = 'Abonnements AMSter+ — Starter $6.99, Pro $14.99, Elite $24.99'
    } else if (page === 'terms') {
      document.title = "Conditions d'Utilisation — AMSter-Trade (8 Articles)"
    } else {
      document.title = 'AMSter-Trade — Simulateur de Trading Éducatif 100 % Virtuel'
    }
  }, [page, featureSlug])

  const navigateToPage = useCallback(
    (next: PageRoute) => {
      const targetHash =
        next === 'home'
          ? '#/'
          : next === 'team'
            ? '#/leadership'
            : next === 'pricing'
              ? '#/abonnement'
              : next === 'terms'
                ? '#/conditions'
                : `#/${next}`
      performRouteTransition(next, currentRef.current.slug, {
        targetHash,
        pushHistory: true,
      })
    },
    [performRouteTransition],
  )

  const openFeaturePage = useCallback(
    (slug: FeatureSlug) => {
      performRouteTransition('detail', slug, {
        targetHash: `#/detail/${slug}`,
        pushHistory: true,
      })
    },
    [performRouteTransition],
  )

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (currentRef.current.page === 'home') {
        scrollToSection(sectionId)
      } else {
        performRouteTransition('home', currentRef.current.slug, {
          targetHash: '#/',
          pushHistory: true,
          afterReveal: () => {
            window.setTimeout(() => scrollToSection(sectionId), 60)
          },
        })
      }
    },
    [performRouteTransition],
  )

  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const homeReady = ready && homeVisited

  return (
    <div
      className={`relative min-h-svh font-sans text-foreground ${
        page === 'pricing' ? 'bg-obsidian' : 'bg-background'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Aller au contenu
      </a>

      <PageLoader onReady={() => setReady(true)} />
      <PageTransition phase={transitionPhase} label={transitionLabel} />

      <Header
        ready={ready}
        activePage={page}
        onNavigatePage={navigateToPage}
        onNavigateSection={navigateToSection}
        onOpenMenu={openMenu}
      />

      <main id="main">
        <div className={page === 'home' ? (homeRevealActive ? 'block page-stage-enter' : 'block') : 'hidden'}>
          <Hero ready={homeReady} active={page === 'home'} onNavigateSection={navigateToSection} />
          <AboutSection ready={homeReady} onOpenFeature={openFeaturePage} />
          <CreateBand ready={homeReady} />
          <MarketsSection ready={homeReady} onOpenFeature={openFeaturePage} />
          <EcosystemSection ready={homeReady} onOpenFeature={openFeaturePage} />
          <FeaturesSection ready={homeReady} onOpenFeature={openFeaturePage} />
          <AppScreensShowcase ready={homeReady} onOpenFeature={openFeaturePage} />
          <SignalMapSection ready={homeReady} onOpenFeature={openFeaturePage} />
          <StatsSection ready={homeReady} />
        </div>

        {page !== 'home' && (
          <div key={`stage-${page}-${featureSlug}-${stageKey}`} className="page-stage-enter">
            {page === 'team' && <TeamPage onBackHome={() => navigateToPage('home')} />}
            {page === 'pricing' && (
              <PricingPage onBackHome={() => navigateToPage('home')} onOpenFeature={openFeaturePage} />
            )}
            {page === 'terms' && (
              <TermsPage onBackHome={() => navigateToPage('home')} onOpenPrivacy={() => navigateToPage('privacy')} />
            )}
            {page === 'privacy' && <PrivacyPage onBackHome={() => navigateToPage('home')} />}
            {page === 'detail' && (
              <FeatureDetailPage
                slug={featureSlug}
                onBack={() => navigateToPage(returnPage === 'detail' ? 'home' : returnPage)}
                onSelectFeature={openFeaturePage}
                onNavigatePage={navigateToPage}
              />
            )}
          </div>
        )}
      </main>

      <Footer
        seamlessTop={page === 'pricing'}
        onOpenFeature={openFeaturePage}
        onNavigatePage={navigateToPage}
        onNavigateSection={navigateToSection}
      />

      <NavMenu
        open={menuOpen}
        onClose={closeMenu}
        onNavigatePage={navigateToPage}
        onNavigateSection={navigateToSection}
        onOpenFeature={openFeaturePage}
      />
    </div>
  )
}
