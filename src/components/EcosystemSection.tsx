import { useState } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons'
import { PhoneFrame } from './PhoneFrame'
import { Eyebrow, LineReveal, PillButton, Reveal } from './Primitives'

type EcosystemTabId = 'ai' | 'charts' | 'companion' | 'security'

interface BentoCardItem {
  code: string
  slug?: FeatureSlug
  badge: string
  title: string
  desc: string
  highlights: string[]
  screenSrc: string
  screenLabel: string
  dark?: boolean
}

const TAB_DEFAULT_SLUG: Record<EcosystemTabId, FeatureSlug> = {
  ai: 'ai-quant-suite',
  charts: 'terminal-34-styles',
  companion: 'jardel-3d-guides',
  security: 'security-11-settings',
}

const ECOSYSTEM_TABS: {
  id: EcosystemTabId
  label: string
  shortLabel: string
  headline: string
  subtitle: string
  cards: BentoCardItem[]
}[] = [
  {
    id: 'ai',
    label: 'Suite 10 Outils IA & Quant',
    shortLabel: '10 Outils IA',
    headline: '10 moteurs d’analyse IA & quantitatifs embarqués',
    subtitle:
      'Survolez chaque moteur pour prévisualiser son écran réel sur le smartphone 3D, ou cliquez pour ouvrir son explication détaillée.',
    cards: [
      {
        code: 'IA · 01',
        slug: 'ai-predictions',
        badge: 'Prévisions & Cône 4H',
        title: 'Explication Graphique IA & Prévisions',
        desc: 'Cône probabiliste de trajectoire sur 21 périodes, jauge de momentum & flux, cascade R:R et commentaire technique rédigé en langage clair.',
        highlights: ['Cône de trajectoire', 'Momentum & Flux', 'Cascade R:R'],
        screenSrc: './screens/ai-predictions.png',
        screenLabel: 'Prévisions IA & Cône 4H',
        dark: true,
      },
      {
        code: 'IA · 02',
        slug: 'ai-signals',
        badge: 'Radar MTF & Audit',
        title: 'Signaux IA Temps Réel (TP1 / TP2 / SL)',
        desc: 'Configurations Long et Short tracées sur les bougies avec Entrée IA, TP1, TP2, Stop-Loss, Radar MTF (15m, 1H, 4H) et Win Rate 30j.',
        highlights: ['Entrée • TP1 • TP2 • SL', 'Radar MTF 15m/1H/4H', 'Audit IA 30j'],
        screenSrc: './screens/ai-signals.png',
        screenLabel: 'Signaux IA & Radar MTF',
      },
      {
        code: 'IA · 03',
        slug: 'ai-scanner',
        badge: 'Scan Live 2s',
        title: 'Scanner Automatique (540 Marchés)',
        desc: 'Balayage continu toutes les 2 secondes de 540 marchés pour isoler cassures, figures chartistes, mouvements de baleines et divergences.',
        highlights: ['540 / 540 marchés', 'Cycle Live (2s)', 'Cassures & Baleines'],
        screenSrc: './screens/ai-scanner.png',
        screenLabel: 'Scanner Live · 540 Marchés',
      },
      {
        code: 'IA · 04',
        slug: 'ai-screener',
        badge: 'Score Quant /100',
        title: 'Screener IA Avancé & Force Algorithmique',
        desc: 'Classement multi-actifs (Crypto, Actions & Or) sur 100 points combinant RSI, RVOL, ADX, Order Blocks 4H et carnet d’ordres OBI.',
        highlights: ['Score Q0–Q100', 'RSI • RVOL • ADX • OBI', 'Matrice & Radar IA'],
        screenSrc: './screens/ai-screener.png',
        screenLabel: 'Screener IA · Score /100',
        dark: true,
      },
      {
        code: 'IA · 05',
        slug: 'ai-backtesting',
        badge: 'Auto-Tune IA',
        title: 'Backtesting IA, Sharpe & Courbe d’Équité',
        desc: 'Test historique EMA Cross Pro & SuperTrend ATR avec Auto-Tune IA, Indice Quant /100, Profit Factor, Max Drawdown, Sharpe et Sortino.',
        highlights: ['Auto-Tune IA', 'Sharpe & Sortino', 'Équité ($) & Replay'],
        screenSrc: './screens/ai-backtesting.png',
        screenLabel: 'Backtesting Auto-Tune IA',
      },
      {
        code: 'IA · 06',
        slug: 'multi-asset-compare',
        badge: '2 à 6 Actifs',
        title: 'Comparaison Multi-Actifs & Corrélation',
        desc: 'Confrontez 2 à 6 instruments simultanément (Top 4 Crypto, Géants Tech IA, Panier Forex) avec RSI en direct, Confrontation et Analyse Comparative.',
        highlights: ['2 à 6 actifs simultanés', 'Confrontation directe', 'Paniers Crypto • Tech • Forex'],
        screenSrc: './screens/multi-asset-compare.png',
        screenLabel: 'Comparaison Multi-Actifs (2 à 6)',
      },
    ],
  },
  {
    id: 'charts',
    label: 'Terminal Pro & 34 Graphiques',
    shortLabel: 'Terminal Pro',
    headline: 'Un terminal graphique institutionnel à 60 FPS',
    subtitle:
      'Flux temps réel WebSocket + simulateur multi-actifs sur 9 unités de temps (1m à 1M), de 2 à 8 graphiques synchronisés et mode Bar Replay.',
    cards: [
      {
        code: 'PRO · 01',
        badge: '9 Timeframes (1m → 1M)',
        title: '34 Styles de Visualisation Graphique',
        desc: 'Bougies japonaises, Heikin Ashi, Renko, Kagi, Point & Figure, Line Break, Smart Money Concepts (SMC), SuperTrend AI, Ichimoku, Radar Baleines et Killzones.',
        highlights: ['SMC & SuperTrend AI', 'Radar Baleines & Killzones', 'Bougies, Renko, Kagi'],
        screenSrc: './screens/terminal-pro.png',
        screenLabel: 'Terminal Pro · 34 Styles & Barres',
        dark: true,
      },
      {
        code: 'PRO · 02',
        badge: 'Orderflow & Volume',
        title: 'Volume Profile HD, Footprint & CVD',
        desc: 'Analysez la microstructure du marché avec la Heatmap de liquidité, les graphiques Footprint, le Cumulative Volume Delta (CVD) et 12 profils de volume.',
        highlights: ['Volume Profile HD', 'Footprint & CVD', 'Heatmap de liquidité'],
        screenSrc: './screens/ai-screener.png',
        screenLabel: 'Structure SMC · RÉS / SUP & OBI',
      },
      {
        code: 'PRO · 03',
        badge: '100+ Outils Techniques',
        title: 'Bibliothèque Technique & Overlays',
        desc: 'Plus de 100 indicateurs, 23 stratégies préconfigurées, 46 motifs chartistes et chandeliers automatiques, ainsi qu’un créateur d’overlays personnalisés.',
        highlights: ['23 stratégies prêtes', '46 motifs chartistes', 'Overlay Creator'],
        screenSrc: './screens/ai-scanner.png',
        screenLabel: 'Détection Figures & Overlays EMA',
      },
      {
        code: 'PRO · 04',
        badge: 'Précision Géométrique',
        title: 'Suite Complète Fibonacci, Gann & Calques',
        desc: 'Tendances, canaux, Fourches de Schiff, retracements/arcs/spirales de Fibonacci, éventails et grilles de Gann, formes éditables et gestionnaire de calques.',
        highlights: ['Fibonacci & Gann complets', 'Fourches de Schiff', 'Gestionnaire de calques'],
        screenSrc: './screens/terminal-pro.png',
        screenLabel: 'Plein Écran Pro & Tracés',
      },
      {
        code: 'PRO · 05',
        slug: 'multi-asset-compare',
        badge: 'Comparaison & Sync',
        title: 'Multi-Chart (2 à 8), Multi-Actifs & Replay',
        desc: 'Comparez 2 à 6 actifs en simultané, synchronisez jusqu’à 8 graphiques et rejouez l’historique bougie par bougie à vitesse réglable.',
        highlights: ['Comparaison 2 à 6 actifs', '2 à 8 vues synchronisées', 'Bar Replay vitesse variable'],
        screenSrc: './screens/multi-asset-compare.png',
        screenLabel: 'Confrontation Multi-Actifs',
        dark: true,
      },
      {
        code: 'PRO · 06',
        slug: 'orders-long-short',
        badge: 'Exécution Continue',
        title: 'Ordres Long / Short (0x–100x) & PnL',
        desc: 'Ordres Marché ou Limite en USD, USDT et EUR, TP/SL automatiques ou manuels, surveillance continue en arrière-plan et carte de trade à partager.',
        highlights: ['Levier 0x à 100x', 'TP / SL & Liquidations auto', 'Carte ShareTrade'],
        screenSrc: './screens/trade-chart.png',
        screenLabel: 'Passage d’Ordres & Positions',
      },
    ],
  },
  {
    id: 'companion',
    label: 'Jardel 3D, Carte & Guides',
    shortLabel: 'Jardel 3D & Carte',
    headline: 'Apprentissage guidé par l’assistant 3D « Jardel »',
    subtitle:
      'Un compagnon 3D vocal conscient de votre écran, un moteur de tutoriels interactifs 60 FPS et un système complet de progression Trader.',
    cards: [
      {
        code: 'EDU · 01',
        badge: 'Assistant Vocal & 3D',
        title: 'Compagnon 3D Flottant « Jardel »',
        desc: 'Robot 3D interactif conscient de la page et de l’actif consulté : répond par bulle contextuelle, chat complet ou synthèse vocale.',
        highlights: ['Conscience contextuelle', 'Synthèse vocale intégrée', 'Chat pédagogique'],
        screenSrc: './screens/ai-scanner.png',
        screenLabel: 'Commentaire Pédagogique en Direct',
        dark: true,
      },
      {
        code: 'EDU · 02',
        badge: 'Omniscience Financière',
        title: 'Encyclopédie Intégrée en Temps Réel',
        desc: 'Chaque indicateur, style de graphique, ordre ou jauge de risque est expliqué instantanément par Jardel sans quitter votre graphique.',
        highlights: ['Glossaire interactif', 'Explication par outil', 'Zéro jargon opaque'],
        screenSrc: './screens/ai-predictions.png',
        screenLabel: 'Explication Graphique Détaillée',
      },
      {
        code: 'EDU · 03',
        badge: 'Moteur 60 FPS',
        title: 'Guides Interactifs & Main 3D Animée',
        desc: 'Découpe lumineuse Spotlight, main 3D reproduisant les gestes à l’écran et Hub centralisé pour relancer le guide de chaque page à tout moment.',
        highlights: ['Découpe Spotlight', 'Main 3D gestuelle', 'Hub de guides par écran'],
        screenSrc: './screens/home-dashboard.png',
        screenLabel: 'Accueil & Hub d’Exploration',
      },
      {
        code: 'EDU · 04',
        slug: 'amster-card-rewards',
        badge: 'Holographique 3D',
        title: 'Ma AMSter-Carte Virtuelle Évolutive',
        desc: 'Carte virtuelle 3D interactive à effet holographique (HoloMosaic) qui évolue visuellement au fil de la progression de votre portefeuille simulé.',
        highlights: ['Rendu 3D ReflectiveCard', 'Paliers Starter / Pro / Elite', 'Évolution dynamique'],
        screenSrc: './screens/profile-account.png',
        screenLabel: 'Mon Compte · Tuile Ma Carte',
        dark: true,
      },
      {
        code: 'EDU · 05',
        slug: 'amster-card-rewards',
        badge: 'Gamification & Défis',
        title: 'Profil Trader, Winrate & Trophées XP',
        desc: 'Suivez votre niveau de trader, votre taux de réussite, relevez des défis pédagogiques, débloquez des badges XP et partagez votre carte de profil.',
        highlights: ['Suivi Winrate % & XP', 'Défis & Trophées', 'Parrainage personnalisé'],
        screenSrc: './screens/wallet.png',
        screenLabel: 'Courbe de Progression & Gains',
      },
      {
        code: 'EDU · 06',
        slug: 'explorer-live-news',
        badge: 'Veille de Marché',
        title: 'Actualités Financières en Direct',
        desc: 'Agrégateur temps réel Crypto, Bourse, Forex, Macroéconomie et IA avec recherche par ticker, favoris Read Later et lecteur d’article complet.',
        highlights: ['Crypto • Bourse • Forex • IA', 'Liste Read Later', 'Lecteur intégré'],
        screenSrc: './screens/news.png',
        screenLabel: 'Flux News en Direct',
      },
    ],
  },
  {
    id: 'security',
    label: 'Sécurité, Cloud & 11 Paramètres',
    shortLabel: 'Sécurité & Cloud',
    headline: 'Architecture sécurisée & contrôle total sur 11 modules',
    subtitle:
      'Synchronisation cloud temps réel, verrouillage PIN & biométrique, capital démo rechargeable de 10 000 $ et transparence RGPD intégrale.',
    cards: [
      {
        code: 'SEC · 01',
        badge: 'Démarrage & Cloud',
        title: 'VaultSplash, Auth & Sync Temps Réel',
        desc: 'Écran d’introduction animé et coffre-fort interactif VaultSplash, connexion e-mail ou Google et synchronisation cloud instantanée Firestore.',
        highlights: ['Coffre-fort VaultSplash', 'Google & Email Auth', 'Sync Cloud temps réel'],
        screenSrc: './screens/home-dashboard.png',
        screenLabel: 'Session Synchronisée Cloud',
        dark: true,
      },
      {
        code: 'SEC · 02',
        badge: 'Protection Locale',
        title: 'Verrouillage Code PIN, 2FA & Biométrie',
        desc: 'Protection de l’application par code PIN à 4 chiffres, déverrouillage biométrique simulé, double authentification et récupération sécurisée du PIN.',
        highlights: ['Code PIN 4 chiffres', 'Accès biométrique', 'Récupération sécurisée'],
        screenSrc: './screens/profile-account.png',
        screenLabel: 'Mon Compte & Sécurité',
      },
      {
        code: 'SEC · 03',
        slug: 'wallet-10k-card',
        badge: 'Portefeuille Démo',
        title: 'Capital 10 000 $ Rechargeable & Exports',
        desc: 'Rechargez instantanément votre solde s’il passe sous 10 000 $, réinitialisez le compte en un clic et exportez vos transactions en CSV ou JSON.',
        highlights: ['Recharge auto < 10 000 $', 'Reset 10 000 $ en 1 clic', 'Exports CSV & JSON'],
        screenSrc: './screens/wallet.png',
        screenLabel: 'Portefeuille Démo Rechargeable',
      },
      {
        code: 'SEC · 04',
        badge: 'Personnalisation',
        title: 'Thèmes, 5 Devises & Alertes Granulaires',
        desc: 'Bascule instantanée Mode Clair / Sombre / Système, affichage multidevises (USD, EUR, GBP, CHF, XOF), fuseau horaire et alertes push/sonores sur mesure.',
        highlights: ['Clair • Sombre • Système', 'USD, EUR, GBP, CHF, XOF', 'Notifications sur mesure'],
        screenSrc: './screens/profile-account.png',
        screenLabel: 'Alertes Signaux & Mode Clair',
      },
      {
        code: 'SEC · 05',
        badge: 'Support Technique',
        title: 'Assistance IA & Tickets Support AT-XXXX',
        desc: 'Diagnostic guidé intelligent, FAQ interactive et création/suivi de tickets techniques numérotés (AT-XXXX) avec rapport de diagnostic automatique.',
        highlights: ['Diagnostic IA guidé', 'Suivi tickets AT-XXXX', 'FAQ & Lanceur de guides'],
        screenSrc: './screens/profile-account.png',
        screenLabel: 'Paramètres & Assistance',
        dark: true,
      },
      {
        code: 'SEC · 06',
        badge: 'Conformité & Droits',
        title: 'Confidentialité (14 Art.) & CGU (.txt)',
        desc: '14 articles de confidentialité, gestion du cache local, export JSON des données personnelles et contrat complet en 8 articles téléchargeable en .txt.',
        highlights: ['14 articles RGPD', 'Contrat 8 articles (.txt)', 'Zéro donnée bancaire'],
        screenSrc: './screens/wallet.png',
        screenLabel: 'Exports CSV / JSON & Droits RGPD',
      },
    ],
  },
]

export function EcosystemSection({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  const [activeTab, setActiveTab] = useState<EcosystemTabId>('ai')
  const [hoveredCardIdx, setHoveredCardIdx] = useState(0)

  const current = ECOSYSTEM_TABS.find((t) => t.id === activeTab) ?? ECOSYSTEM_TABS[0]
  const tabSlug = TAB_DEFAULT_SLUG[activeTab]
  const previewCard = current.cards[hoveredCardIdx] ?? current.cards[0]
  const previewSlug = previewCard.slug ?? tabSlug

  const handleSelectTab = (next: EcosystemTabId) => {
    setActiveTab(next)
    setHoveredCardIdx(0)
  }

  return (
    <section id="ecosystem" className="bg-surface py-16 sm:py-24 lg:py-30">
      <div className="shell px-4 sm:px-8">
        {/* Header + Action */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal ready={ready} y={12}>
              <Eyebrow bordered>Architecture Complète · 11 Modules Intégrés</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              ready={ready}
              delay={100}
              text="Tout l'écosystème AMSter-Trade, module par module."
              className="mt-4 max-w-[22ch] text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#111111] sm:text-5xl"
            />
          </div>

          <Reveal ready={ready} y={12} delay={180}>
            <PillButton variant="dark" withArrow arrow="up-right" onClick={() => onOpenFeature(tabSlug)}>
              Voir le détail du module
            </PillButton>
          </Reveal>
        </div>

        {/* Interactive Module Category Tabs */}
        <div
          role="tablist"
          aria-label="Modules de la plateforme AMSter-Trade"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 sm:mt-10 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {ECOSYSTEM_TABS.map((tab) => {
            const isSelected = tab.id === activeTab
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectTab(tab.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-3 sm:text-sm ${
                  isSelected
                    ? 'bg-ink text-white shadow-[0_10px_24px_rgba(10,10,10,0.16)]'
                    : 'border border-[#d8e7f5] bg-white text-[#111111]/72 hover:border-accent hover:text-[#111111]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${isSelected ? 'bg-accent' : 'bg-[#cbd5e1]'}`}
                  />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Category Subheader */}
        <div className="mt-7 flex flex-col gap-1.5 sm:mt-9">
          <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111111] sm:text-2xl">{current.headline}</h3>
          <p className="max-w-3xl text-xs leading-relaxed text-muted sm:text-sm">{current.subtitle}</p>
        </div>

        {/* Asymmetric 12-Col Layout: 2x3 Bento Cards (Left) + Live-Morphing Sticky 3D Tilted Smartphone (Right) */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-9">
          {/* Left 8 Columns: 6 Clickable Bento Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-8">
            {current.cards.map((card, idx) => {
              const cardSlug = card.slug ?? tabSlug
              const isPreviewed = idx === hoveredCardIdx
              return (
                <a
                  key={card.code}
                  href={`#/detail/${cardSlug}`}
                  onMouseEnter={() => setHoveredCardIdx(idx)}
                  onFocus={() => setHoveredCardIdx(idx)}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenFeature(cardSlug)
                  }}
                  className={`group flex flex-col justify-between gap-5 rounded-[1.5rem] p-5 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                    card.dark
                      ? `border bg-ink text-white shadow-[0_16px_38px_rgba(3,7,18,0.14)] ${
                          isPreviewed ? 'border-accent/70 ring-2 ring-accent/20' : 'border-white/10 hover:border-accent/55'
                        }`
                      : `border bg-white text-[#111111] shadow-[0_10px_30px_rgba(15,23,42,0.04)] ${
                          isPreviewed ? 'border-accent ring-2 ring-accent/20' : 'border-[#dce9f5] hover:border-accent'
                        }`
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-wider ${
                          card.dark ? 'text-accent' : 'text-accent-deep'
                        }`}
                      >
                        {card.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                          card.dark
                            ? 'border border-white/15 bg-white/[0.06] text-accent-soft'
                            : 'border border-[#dfeefb] bg-[#f2f8fd] text-[#0284c7]'
                        }`}
                      >
                        <span>{card.badge}</span>
                        <ArrowUpRightIcon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h4
                      className={`mt-4 text-lg font-bold tracking-[-0.015em] sm:text-xl ${
                        card.dark ? 'text-white' : 'text-[#0a0a0a]'
                      }`}
                    >
                      {card.title}
                    </h4>

                    <p
                      className={`mt-2.5 text-xs leading-relaxed sm:text-sm ${
                        card.dark ? 'text-white/65' : 'text-[#111111]/68'
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1">
                    {card.highlights.map((h) => (
                      <li
                        key={h}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                          card.dark
                            ? 'border border-white/15 bg-white/[0.04] text-white/85'
                            : 'border border-[#e2ecf5] bg-surface text-[#111111]/80'
                        }`}
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </a>
              )
            })}
          </div>

          {/* Right 4 Columns: Sticky Levitating & Tilted 3D Black Titanium Smartphone Preview */}
          <div className="lg:sticky lg:top-26 lg:col-span-4">
            <div className="relative flex flex-col items-center overflow-visible rounded-[1.75rem] border border-[#d8e8f8] bg-linear-to-b from-white via-[#f3f9ff] to-[#e7f2fe] px-6 py-9 shadow-[0_18px_48px_rgba(15,23,42,0.06)] sm:py-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]/22 blur-3xl"
              />

              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4e6f8] bg-white/90 px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#0284c7] shadow-2xs">
                <span className="size-1.5 rounded-full bg-accent-deep" />
                {previewCard.code} · {previewCard.screenLabel}
              </span>

              <div className="relative z-10 w-[13rem] py-2 sm:w-[14.25rem]">
                <PhoneFrame
                  src={previewCard.screenSrc}
                  alt={`Aperçu mobile — ${previewCard.title}`}
                  elevated
                  tilt={4.5}
                  rotateY={-13}
                  rotateX={3.5}
                  float
                  floatPhase={1.1}
                  parallax={14}
                  onClick={() => onOpenFeature(previewSlug)}
                />
              </div>

              <button
                type="button"
                onClick={() => onOpenFeature(previewSlug)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0284c7]"
              >
                <span>Ouvrir cette fonctionnalité</span>
                <ArrowRightIcon className="text-accent" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
