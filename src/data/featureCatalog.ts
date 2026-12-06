export type FeatureSlug =
  | 'simulator-overview'
  | 'terminal-34-styles'
  | 'orders-long-short'
  | 'explorer-live-news'
  | 'wallet-10k-card'
  | 'ai-quant-suite'
  | 'ai-predictions'
  | 'ai-signals'
  | 'ai-scanner'
  | 'ai-screener'
  | 'ai-backtesting'
  | 'multi-asset-compare'
  | 'jardel-3d-guides'
  | 'amster-card-rewards'
  | 'security-11-settings'
  | 'plan-standard'
  | 'plan-pro'
  | 'plan-institutional'

export interface FeatureBlockScreen {
  src: string
  label: string
  targetSlug?: FeatureSlug
}

export interface FeatureBlock {
  code: string
  title: string
  desc: string
  bullets: string[]
  screen?: FeatureBlockScreen
}

export interface FeatureDetailData {
  slug: FeatureSlug
  category: string
  title: string
  subtitle: string
  pills: string[]
  metrics: { label: string; value: string; desc: string }[]
  blocks: FeatureBlock[]
  steps: { step: string; title: string; desc: string }[]
  related: { slug: FeatureSlug; label: string }[]
}

export const FEATURE_CATALOG: Record<FeatureSlug, FeatureDetailData> = {
  'simulator-overview': {
    slug: 'simulator-overview',
    category: 'Présentation Complète · Simulateur 100 % Virtuel',
    title: 'Comment fonctionne le simulateur éducatif AMSter-Trade',
    subtitle:
      "AMSter-Trade réunit un terminal graphique institutionnel (34 styles), 10 moteurs d'analyse IA, un compagnon vocal 3D « Jardel » et un portefeuille démo rechargeable de 10 000 $ — strictement sans courtier et sans aucun risque financier.",
    pills: ['Zéro Argent Réel (No Broker)', 'Capital Démo 10 000 $', '11 Modules Intégrés'],
    metrics: [
      {
        label: 'Visualisation Pro',
        value: '34 Styles',
        desc: '9 unités de temps (1m à 1M), 100+ indicateurs et jusqu’à 8 graphiques synchronisés.',
      },
      {
        label: 'Intelligence Artificielle',
        value: '10 Outils IA',
        desc: 'Prévisions, Signaux TP/SL, Scanner 2s, Screener IA, Backtesting, Heatmap et Dark Pool.',
      },
      {
        label: 'Entraînement Sans Risque',
        value: '10 000 $',
        desc: 'Capital virtuel rechargeable instantanément et export complet des historiques CSV / JSON.',
      },
    ],
    blocks: [
      {
        code: 'MOD · 01',
        title: 'Terminal Graphique & Multi-Marchés',
        desc: 'Analysez les cotations Crypto en direct (WebSocket) ainsi que le Forex, les Actions et les Matières premières simulées.',
        bullets: [
          '34 styles : Bougies, Heikin Ashi, Renko, SMC, SuperTrend AI, Footprint, CVD',
          'Suite complète de dessin : Fibonacci, Gann, Fourches de Schiff et calques',
          'Mode Bar Replay bougie par bougie pour vous entraîner sur historique',
        ],
        screen: {
          src: './screens/terminal-pro.png',
          label: 'Terminal Graphique Pro · Échange, Timeframe & Barres',
          targetSlug: 'terminal-34-styles',
        },
      },
      {
        code: 'MOD · 02',
        title: 'Passage d’Ordres Long / Short & Portefeuille 10 000 $',
        desc: 'Exécutez vos stratégies au marché ou par ordre limite comme sur un desk professionnel, mais 100 % en fonds fictifs.',
        bullets: [
          'Devises virtuelles USD, USDT ou EUR et effet de levier réglable de 0x à 100x',
          'Configuration automatique ou manuelle du Take-Profit (TP) et Stop-Loss (SL)',
          'Courbe de progression depuis 10 000 $, gains/pertes clôturés et recharge démo instantanée',
        ],
        screen: {
          src: './screens/wallet.png',
          label: 'Portefeuille Virtuel · Progression & Recharge Démo',
          targetSlug: 'wallet-10k-card',
        },
      },
      {
        code: 'MOD · 03',
        title: 'Suite IA Embarquée & Compagnon 3D « Jardel »',
        desc: 'Combinez les signaux algorithmiques, les projections de trajectoire et l’accompagnement vocal 3D contextuel.',
        bullets: [
          'Signaux IA TP1 / TP2 / SL, Scanner Live (540 marchés / 2s), Screener IA et Backtesting Auto-Tune',
          'Explication Graphique IA détaillée avec cône de prévisions et cascade Risque / Rendement',
          'Robot 3D « Jardel » et tutoriels Spotlight 60 FPS avec main 3D gestuelle',
        ],
        screen: {
          src: './screens/ai-predictions.png',
          label: 'Signaux IA & Cône de Prévisions Probabilistes',
          targetSlug: 'ai-quant-suite',
        },
      },
      {
        code: 'MOD · 04',
        title: 'Mon Compte, Sécurité Cloud & Ma AMSter-Carte 3D',
        desc: 'Vos progrès, préférences, alertes et historiques virtuels sont synchronisés et valorisés au fil de votre apprentissage.',
        bullets: [
          'Connexion Email/Google avec synchronisation Firestore, code PIN et biométrie',
          'Notifications d’alertes & signaux, bascule Mode Clair / Sombre et parrainage intégré',
          'Modules Améliorations, Récompenses XP et Ma AMSter-Carte 3D holographique',
        ],
        screen: {
          src: './screens/profile-account.png',
          label: 'Mon Compte · Alertes, Parrainage & Ma Carte',
          targetSlug: 'amster-card-rewards',
        },
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Téléchargez l’application sur Google Play',
        desc: 'Créez votre profil éducatif en quelques secondes et sécurisez votre accès par code PIN à 4 chiffres ou biométrie.',
      },
      {
        step: '02',
        title: 'Activez votre portefeuille virtuel de 10 000 $',
        desc: 'Explorez Crypto, Forex, Actions et Matières premières et lancez les guides interactifs 60 FPS ou l’assistant Jardel.',
      },
      {
        step: '03',
        title: 'Simulez, backtestez et progressez sans risque',
        desc: 'Testez vos ordres Long/Short, analysez votre Winrate % et rechargez votre capital démo à 10 000 $ dès que nécessaire.',
      },
    ],
    related: [
      { slug: 'terminal-34-styles', label: 'Terminal Pro & 34 Styles' },
      { slug: 'ai-quant-suite', label: 'Suite des 10 Outils IA' },
      { slug: 'jardel-3d-guides', label: 'Compagnon 3D « Jardel »' },
    ],
  },

  'terminal-34-styles': {
    slug: 'terminal-34-styles',
    category: 'Module 03 · Terminal de Trading & Graphiques Pro',
    title: 'Terminal Graphique Pro : 34 Styles, 100+ Outils & Multi-Chart',
    subtitle:
      "Conçu pour la précision technique à 60 FPS, le ChartDashboard d'AMSter-Trade combine les flux WebSocket temps réel, 34 modes de représentation visuelle, l'analyse Orderflow et jusqu'à 8 graphiques synchronisés.",
    pills: ['34 Styles Graphiques', '9 Timeframes (1m → 1M)', '2 à 8 Graphiques Sync'],
    metrics: [
      {
        label: 'Styles de Graphiques',
        value: '34',
        desc: 'Classiques, algorithmiques IA, Smart Money Concepts et flux Orderflow.',
      },
      {
        label: 'Bibliothèque Technique',
        value: '100+',
        desc: '23 stratégies préconfigurées, 46 motifs chartistes et 12 profils de volume.',
      },
      {
        label: 'Mode Multi-Écrans',
        value: '2 à 8',
        desc: 'Affichage simultané synchronisé par actif et par unité de temps.',
      },
    ],
    blocks: [
      {
        code: 'CHART · 01',
        title: 'Mode Plein Écran Pro : Échange, Timeframe & 34 Styles de Barres',
        desc: 'Passez en affichage immersif sans distraction avec le dock rapide Échange, Timeframe et Barres pour basculer entre les 34 représentations.',
        bullets: [
          'Classiques : Bougies japonaises, Bougies creuses, Heikin Ashi, Ligne, Aire, Baseline, OHLC, Renko, Kagi, Point & Figure, Line Break',
          'Analyse Pro & IA : Smart Money Concepts (SMC), SuperTrend AI, Nuage Ichimoku, Radar Baleines, Killzones',
          'Dock inférieur Pro (Échange • Timeframe • Barres), sélecteur USD et bouton Positions toujours accessible',
        ],
        screen: {
          src: './screens/terminal-pro.png',
          label: 'Terminal Plein Écran · Échange, Timeframe & Barres (34 Styles)',
        },
      },
      {
        code: 'CHART · 02',
        title: 'Vue Standard, Unités Rapides (1m–1M) & Passage d’Ordres',
        desc: 'Changez d’horizon temporel en un tap et ouvrez instantanément le ticket d’ordre virtuel depuis votre graphique.',
        bullets: [
          '9 Timeframes disponibles : 1m, 5m, 15m, 30m, 1H, 4H, 1J, 1S, 1M',
          'Accès direct au bouton Trade, au basculement plein écran et au suivi des Positions actives',
          'Flux WebSocket temps réel sur Crypto + simulateur continu Forex, Actions et Matières premières',
        ],
        screen: {
          src: './screens/trade-chart.png',
          label: 'Vue Standard · Unités 1m/5m/15m/30m & Bouton Trade',
          targetSlug: 'orders-long-short',
        },
      },
      {
        code: 'CHART · 03',
        title: 'Structures SMC, Supports / Résistances & Suite Géométrique',
        desc: 'Détectez automatiquement les cassures de structure (BOS), Order Blocks et tracez Fibonacci, Gann et Fourches de Schiff.',
        bullets: [
          'Tracé automatique des seuils Résistance (RÉS) et Support (SUP) dynamiques + 100+ indicateurs',
          'Suite complète de dessin : tendances, canaux, Fibonacci (arcs, spirales), Gann et gestionnaire de calques',
          '23 stratégies préconfigurées, 46 motifs chartistes et 12 profils de volume (Footprint, CVD, Volume Profile HD)',
        ],
        screen: {
          src: './screens/ai-screener.png',
          label: 'Structure Graphique · Niveaux RÉS / SUP & BOS 4H',
          targetSlug: 'ai-screener',
        },
      },
      {
        code: 'CHART · 04',
        title: 'Multi-Chart (2 à 8), Comparaison Multi-Actifs & Bar Replay',
        desc: 'Synchronisez plusieurs graphiques, confrontez 2 à 6 actifs en simultané et rejouez l’historique bougie par bougie.',
        bullets: [
          'MultiChartLayout : de 2 à 8 graphiques synchronisés par actif et unité de temps',
          'Comparaison Multi-Actifs (2 à 6 instruments simultanés) avec paniers Crypto, Tech IA et Forex',
          'Mode Bar Replay : lecture historique bougie par bougie à vitesse réglable pour s’entraîner sans biais',
        ],
        screen: {
          src: './screens/multi-asset-compare.png',
          label: 'Multi-Actifs · Confrontation Simultanée de 2 à 6 Actifs',
          targetSlug: 'multi-asset-compare',
        },
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Sélectionnez votre marché dans AssetSelectorDrawer',
        desc: 'Choisissez une paire Crypto en flux direct ou un actif Forex, Action ou Matière première simulée.',
      },
      {
        step: '02',
        title: 'Activez votre style visuel et vos tracés',
        desc: 'Combinez SMC, Volume Profile HD ou Footprint avec vos niveaux de Fibonacci et calques personnalisés.',
      },
      {
        step: '03',
        title: 'Répétez vos scénarios en mode Bar Replay',
        desc: 'Avancez bougie par bougie pour valider votre lecture du marché sans biais du futur.',
      },
    ],
    related: [
      { slug: 'multi-asset-compare', label: 'Comparaison Multi-Actifs (2 à 6)' },
      { slug: 'orders-long-short', label: 'Ordres Long / Short & TP/SL' },
      { slug: 'ai-backtesting', label: 'Backtesting IA & Replay' },
    ],
  },

  'orders-long-short': {
    slug: 'orders-long-short',
    category: 'Module 04 · Passage d’Ordres & Gestion des Positions',
    title: 'Simulateur d’Ordres Long / Short (0x–100x) & Surveillance PnL',
    subtitle:
      'Apprenez à maîtriser le dimensionnement de position, l’effet de levier et la protection du capital grâce à un moteur d’exécution virtuel qui surveille vos positions en continu.',
    pills: ['Achat Long & Vente Short', 'Levier Réglable 0x à 100x', 'Exécution TP / SL Continue'],
    metrics: [
      {
        label: 'Effet de Levier Simulé',
        value: '0x – 100x',
        desc: 'Comprenez concrètement l’impact du levier sur la marge et le seuil de liquidation.',
      },
      {
        label: 'Devises de Calcul',
        value: '3 Devises',
        desc: 'Saisie directe du montant en USD, USDT ou EUR.',
      },
      {
        label: 'Surveillance Active',
        value: 'Temps Réel',
        desc: 'Déclenchement automatique TP, SL, Limites et Liquidations en arrière-plan.',
      },
    ],
    blocks: [
      {
        code: 'ORD · 01',
        title: 'Take-Profit, Stop-Loss & Ratio Risque / Rendement Visuel',
        desc: 'Visualisez directement sur le graphique votre point d’entrée, votre Stop-Loss et vos paliers TP1 / TP2 avant de valider votre simulation.',
        bullets: [
          'Affichage graphique instantané des lignes SL, ENTRÉE, TP1 et TP2 avec probabilités',
          'Calcul automatique du ratio Risque / Rendement (ex. R:R 1:2.45) et du potentiel net',
          'Apprentissage discipliné de la protection du capital sur scénarios Long et Short',
        ],
        screen: {
          src: './screens/ai-signals.png',
          label: 'Plan d’Ordre Graphique · Entrée, TP1, TP2 & Stop-Loss',
          targetSlug: 'ai-signals',
        },
      },
      {
        code: 'ORD · 02',
        title: 'Suivi des Positions, Historique & PnL Clôturé',
        desc: 'Vos positions ouvertes et clôturées mettent à jour votre capital virtuel en continu, même en arrière-plan.',
        bullets: [
          'Séparation transparente des Pertes clôturées et des Gains clôturés en dollars virtuels',
          'Onglets Positions actives, Historique complet des trades exécutés et Actifs détenus',
          'Accès rapide « Ouvrir un trade démo » et rechargement instantané du solde',
        ],
        screen: {
          src: './screens/wallet.png',
          label: 'Suivi PnL · Gains Clôturés, Positions & Historique',
          targetSlug: 'wallet-10k-card',
        },
      },
      {
        code: 'ORD · 03',
        title: 'Ordres au Marché & Ordres Limites (0x–100x)',
        desc: 'Entraînez-vous à entrer immédiatement au prix courant ou à placer des ordres d’attente sur vos zones clés.',
        bullets: [
          'Achat (Buy / Long) pour jouer la hausse et Vente (Sell / Short) pour jouer la baisse',
          'Choix instantané du capital engagé en USD, USDT ou EUR',
          'Curseur d’effet de levier pédagogique de 0x (au comptant) jusqu’à 100x',
        ],
      },
      {
        code: 'ORD · 04',
        title: 'Cartes de Performance ShareTradeSheet',
        desc: 'Documentez votre journal d’apprentissage et partagez vos meilleures simulations.',
        bullets: [
          'Génération automatique d’une carte visuelle récapitulative du trade simulé',
          'Affichage de la paire, du sens Long/Short, du point d’entrée/sortie et du rendement %',
          'Mention claire de l’environnement éducatif AMSter-Trade',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Choisissez le sens (Long / Short) et le type d’ordre',
        desc: 'Sélectionnez Marché ou Limite, définissez le montant virtuel et ajustez le levier.',
      },
      {
        step: '02',
        title: 'Verrouillez votre Stop-Loss et vos paliers TP1 / TP2',
        desc: 'Vérifiez votre ratio Risque/Rendement affiché automatiquement avant de confirmer.',
      },
      {
        step: '03',
        title: 'Suivez le PnL en direct et analysez le résultat',
        desc: 'Laissez le moteur exécuter votre plan ou ajustez vos niveaux depuis le panneau des positions.',
      },
    ],
    related: [
      { slug: 'wallet-10k-card', label: 'Portefeuille Virtuel 10 000 $' },
      { slug: 'terminal-34-styles', label: 'Terminal Pro 34 Styles' },
      { slug: 'ai-signals', label: 'Signaux IA & Risque R:R' },
    ],
  },

  'explorer-live-news': {
    slug: 'explorer-live-news',
    category: 'Modules 02 & 07 · Explorateur Multi-Actifs & Actualités Live',
    title: 'Explorateur de Marchés en Direct & Flux d’Actualités Temps Réel',
    subtitle:
      'Retrouvez sur un seul tableau de bord l’ensemble des classes d’actifs simulées ainsi qu’un agrégateur d’actualités financières en direct pour relier analyse fondamentale et technique.',
    pills: ['Crypto • Forex • Actions • Matières 1res', 'Recherche & Listes Personnalisées', 'Agrégateur News & Read Later'],
    metrics: [
      {
        label: 'Classes d’Actifs',
        value: '4 Pôles',
        desc: 'Crypto monnaies (WebSocket direct), Forex, Actions internationales et Matières premières.',
      },
      {
        label: 'Thématiques News',
        value: '5 Flux',
        desc: 'Actualités Crypto, Forex, Actions, Intelligence Artificielle et Communauté.',
      },
      {
        label: 'Navigation Rapide',
        value: 'Menu +',
        desc: 'Création de listes personnalisées et accès direct au graphique de chaque actif.',
      },
    ],
    blocks: [
      {
        code: 'EXP · 01',
        title: 'Accueil & Explorateur Multi-Marchés (HomeDashboard)',
        desc: 'Visualisez immédiatement votre solde global, vos actifs à analyser et vos mini-courbes de tendance dès l’ouverture.',
        bullets: [
          'Onglets rapides : Crypto monnaies, Forex, Actions et Matières premières',
          'Carrousel « Actifs à analyser » et cartes interactives avec sparklines temps réel',
          'Bouton « Créer mes listes » et favoris ★ pour organiser votre veille quotidienne',
        ],
        screen: {
          src: './screens/home-dashboard.png',
          label: 'Accueil · Explorateur Multi-Actifs & Sparklines',
        },
      },
      {
        code: 'EXP · 02',
        title: 'Comparaison Multi-Actifs (2 à 6) & Paniers Thématiques',
        desc: 'Confrontez simultanément de 2 à 6 instruments pour identifier en un coup d’œil la force relative du marché.',
        bullets: [
          'Paniers prêts à l’emploi : Top 4 Crypto, Géants Tech IA (4) et Panier Forex (4)',
          'Sélection numérotée avec sparkline, prix en direct, variation % et RSI temps réel par actif',
          'Barre de sélection active (ex. BTC, ETH, XRP) avec modes Confrontation et Analyse Comparative',
        ],
        screen: {
          src: './screens/multi-asset-compare.png',
          label: 'Comparaison Multi-Actifs · 2 à 6 Instruments en Simultané',
          targetSlug: 'multi-asset-compare',
        },
      },
      {
        code: 'EXP · 03',
        title: 'Agrégateur d’Actualités en Direct (News)',
        desc: 'Suivez en continu les catalyseurs macroéconomiques et sectoriels qui animent les marchés mondiaux.',
        bullets: [
          '5 rubriques dédiées : Crypto, Forex, Actions, IA et Communauté avec badge HOT',
          'Compteurs de lectures, mentions J’aime et sauvegarde instantanée en favoris Read Later',
          'Lecteur d’article intégré et recherche ciblée sans quitter l’application',
        ],
        screen: {
          src: './screens/news.png',
          label: 'Onglet News · Flux Crypto, Forex, Actions & IA',
        },
      },
      {
        code: 'EXP · 04',
        title: 'Filtrage Algorithmique & Bascule vers le Graphique',
        desc: 'Passez instantanément de votre veille multi-actifs vers le Screener IA ou le Terminal Graphique Pro.',
        bullets: [
          'Recherche instantanée par nom ou ticker et tri par performance ou volume relatif (RVOL)',
          'Score de Force Algorithmique /100 combinant RSI, RVOL, ADX et carnet OBI',
          'Ouverture directe sur le Terminal Pro pour préparer votre scénario virtuel',
        ],
        screen: {
          src: './screens/ai-screener.png',
          label: 'Screener IA · Filtrage Multi-Marchés & Score /100',
          targetSlug: 'ai-screener',
        },
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Filtrez les marchés par classe ou créez vos listes',
        desc: 'Repérez les actifs les plus dynamiques parmi Crypto, Forex, Actions et Matières premières.',
      },
      {
        step: '02',
        title: 'Consultez les actualités associées dans News',
        desc: 'Comprenez le contexte fondamental grâce aux flux Crypto, Forex, Actions et IA.',
      },
      {
        step: '03',
        title: 'Basculez en un tap vers le Terminal Graphique Pro',
        desc: 'Ouvrez directement l’actif choisi sur le graphique pour préparer votre scénario virtuel.',
      },
    ],
    related: [
      { slug: 'terminal-34-styles', label: 'Terminal Graphique 34 Styles' },
      { slug: 'ai-screener', label: 'Screener IA Multi-Actifs' },
      { slug: 'wallet-10k-card', label: 'Portefeuille Virtuel 10 000 $' },
    ],
  },

  'wallet-10k-card': {
    slug: 'wallet-10k-card',
    category: 'Module 06 · Portefeuille Virtuel & Rapports',
    title: 'Portefeuille Virtuel Rechargeable de 10 000 $ & Exports CSV / JSON',
    subtitle:
      'Apprenez à gérer un capital réaliste démarrant à 10 000 $ en fonds 100 % fictifs, visualisez votre courbe de progression en direct et exportez vos relevés complets.',
    pills: ['Capital Démo 10 000 $', 'Ajouter des Fonds (Démo) en 1 Clic', 'Export Relevés CSV / JSON'],
    metrics: [
      {
        label: 'Dotation Initiale',
        value: '10 000 $',
        desc: 'Fonds strictement virtuels dédiés à l’entraînement sans aucun dépôt bancaire.',
      },
      {
        label: 'Sécurité Éducative',
        value: 'Illimitée',
        desc: 'Bouton « + Ajouter des fonds (Démo) » et réinitialisation complète à tout moment.',
      },
      {
        label: 'Formats d’Audit',
        value: 'CSV & JSON',
        desc: 'Exportez l’intégralité de vos transactions virtuelles pour tenir votre journal.',
      },
    ],
    blocks: [
      {
        code: 'WAL · 01',
        title: 'Courbe de Progression & Comptabilité Temps Réel',
        desc: 'Visualisez l’évolution complète de votre capital simulé depuis vos 10 000 $ initiaux jusqu’à votre solde actuel.',
        bullets: [
          'Courbe d’équité claire traçant Début ($10,000), Progression et solde Actuel',
          'Bilan précis des Pertes clôturées et des Gains clôturés + bouton « + Ajouter des fonds (Démo) »',
          'Navigation directe entre Positions ouvertes, Historique des trades et Actifs suivis',
        ],
        screen: {
          src: './screens/wallet.png',
          label: 'Portefeuille · Solde Simulation, Courbe & Gains Clôturés',
        },
      },
      {
        code: 'WAL · 02',
        title: 'Synchronisation Instantanée avec l’Accueil Multi-Actifs',
        desc: 'Votre solde disponible et sa variation par classe d’actifs restent visibles dès l’écran principal.',
        bullets: [
          'Affichage synchronisé du portefeuille global en haut de l’explorateur d’actifs',
          'Suivi immédiat de la variation en dollars et en pourcentage',
          'Affichage multi-devises paramétrable (USD, EUR, GBP, CHF, XOF)',
        ],
        screen: {
          src: './screens/home-dashboard.png',
          label: 'Accueil · Solde Global Synchronisé en Temps Réel',
          targetSlug: 'explorer-live-news',
        },
      },
      {
        code: 'WAL · 03',
        title: 'Historique Filtré des Transactions (TransactionList)',
        desc: 'Retrouvez chaque ordre exécuté avec tous ses paramètres d’entrée et de sortie.',
        bullets: [
          'Recherche instantanée par actif, sens Long/Short ou résultat (WalletSearch)',
          'Détail complet des prix d’exécution, TP/SL atteints et PnL réalisé',
          'Traçabilité idéale pour corriger ses biais de trading',
        ],
      },
      {
        code: 'WAL · 04',
        title: 'Export Professionnel des Relevés (WalletExport)',
        desc: 'Exploitez vos statistiques d’entraînement dans Excel, Python ou votre journal personnel.',
        bullets: [
          'Téléchargement instantané au format tableur CSV ou structuré JSON',
          'Respect intégral de la portabilité de vos données locales et cloud',
          'Compatible avec l’analyse de performance du module Mon Compte',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Démarrez avec 10 000 $ de fonds virtuels',
        desc: 'Répartissez votre marge libre entre différents marchés pour tester votre gestion du capital.',
      },
      {
        step: '02',
        title: 'Auditez votre courbe et vos gains dans Portefeuille',
        desc: 'Consultez votre progression et votre historique pour identifier vos configurations gagnantes.',
      },
      {
        step: '03',
        title: 'Exportez vos relevés ou rechargez en 1 clic',
        desc: 'Sauvegardez vos résultats en CSV/JSON ou ajoutez des fonds démo sans aucune limite.',
      },
    ],
    related: [
      { slug: 'orders-long-short', label: 'Passage d’Ordres Long / Short' },
      { slug: 'ai-backtesting', label: 'Backtesting IA & Courbe d’Équité' },
      { slug: 'amster-card-rewards', label: 'Ma AMSter-Carte 3D & XP' },
    ],
  },

  'ai-quant-suite': {
    slug: 'ai-quant-suite',
    category: 'Module 05 · Suite de 10 Outils d’Analyse IA & Quantitatifs',
    title: 'Les 10 Moteurs d’Analyse IA, Scanner Live, Screener & Backtesting',
    subtitle:
      "AMSter-Trade met à la disposition des apprenants une suite complète d'outils quantitatifs et d'intelligence artificielle : signaux TP/SL multi-horizons, scanner live sur 540 marchés, screener algorithmique et backtesting complet.",
    pills: ['Signaux IA & Prévisions 4H', 'Scanner 540 Marchés (2s)', 'Screener IA & Backtesting Auto-Tune'],
    metrics: [
      {
        label: 'Couverture Scanner Live',
        value: '540 / 540',
        desc: 'Balayage continu toutes les 2 secondes des cassures, figures chartistes, baleines et divergences.',
      },
      {
        label: 'Force Algorithmique',
        value: 'Score /100',
        desc: 'Screener IA combinant RSI, RVOL, ADX, structure BOS et déséquilibre du carnet OBI.',
      },
      {
        label: 'Validation Quant',
        value: 'Auto-Tune IA',
        desc: 'Backtesting réel avec Win Rate, Profit Factor, Max Drawdown et ratios Sharpe / Sortino.',
      },
    ],
    blocks: [
      {
        code: 'IA · 01',
        title: 'Signaux IA Temps Réel, Radar MTF & Cône de Prévisions',
        desc: 'Obtenez des scénarios structurés avec niveaux Entrée IA, TP1, TP2, Stop-Loss et cône probabiliste de trajectoire.',
        bullets: [
          'Onglets Signaux, Radar MTF, Risque R:R et Audit IA avec Confiance moyenne, Win Rate 30j et R:R moyen',
          'Tracé direct sur le graphique de l’Entrée IA, des cibles TP1 / TP2 et du seuil Stop-Loss',
          'Explication Graphique IA Détaillée : Prévisions & Jauge, Momentum & Flux et Cascade R:R',
        ],
        screen: {
          src: './screens/ai-signals.png',
          label: 'Signaux IA · Radar MTF, TP1/TP2/SL & Prévisions',
          targetSlug: 'ai-signals',
        },
      },
      {
        code: 'IA · 02',
        title: 'Scanner Automatique Live (540 Marchés · Cycle 2s)',
        desc: 'Repérez instantanément les configurations techniques actives sur l’ensemble des marchés suivis.',
        bullets: [
          'Filtres rapides : Tous, Cassures, Figures chartistes, Baleines et Divergences',
          'Calcul précis du Pivot Cassure, de la Cible IA, du Stop d’invalidation et du potentiel %',
          'Synthèse rédigée automatiquement expliquant la structure EMA, le carnet OBI et le momentum RSI',
        ],
        screen: {
          src: './screens/ai-scanner.png',
          label: 'Scanner Automatique · 540/540 Marchés en Direct (2s)',
          targetSlug: 'ai-scanner',
        },
      },
      {
        code: 'IA · 03',
        title: 'Screener IA Avancé, Matrice & Force Algorithmique',
        desc: 'Classez les opportunités multi-actifs grâce à une notation algorithmique sur 100 points en temps réel.',
        bullets: [
          'Univers Tous, Crypto, Actions & Or et Favoris ★ avec onglets Screener, Filtres, Matrice et Radar IA',
          'Indicateurs globaux instantanés : % Haussiers, RSI Moyen, RVOL Moyen et Leader IA (ex. Q98)',
          'Jauge de Force Algorithmique agrégeant RSI, RVOL, ADX, Order Blocks et Carnet OBI',
        ],
        screen: {
          src: './screens/ai-screener.png',
          label: 'Screener IA · Score /100, Matrice & Force Algorithmique',
          targetSlug: 'ai-screener',
        },
      },
      {
        code: 'IA · 04',
        title: 'Backtesting IA, Auto-Tune, Heatmap & Stress Test',
        desc: 'Testez objectivement vos stratégies sur historique et évaluez la résilience de votre portefeuille virtuel.',
        bullets: [
          'Stratégies EMA Cross Pro, SuperTrend ATR et Auto-Tune IA avec Indice Quant IA /100',
          'Statistiques complètes : Performance nette, Alpha vs Buy & Hold, Profit Factor, Drawdown, Sharpe & Sortino',
          'Complété par la Heatmap de Liquidation, le Dark Pool Simulator, le mode What-If et la Corrélation',
        ],
        screen: {
          src: './screens/ai-backtesting.png',
          label: 'Backtesting IA · Auto-Tune, Sharpe & Courbe d’Équité',
          targetSlug: 'ai-backtesting',
        },
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Balayez le marché avec le Scanner 2s & le Screener IA',
        desc: 'Identifiez en quelques secondes les actifs affichant le meilleur score algorithmique.',
      },
      {
        step: '02',
        title: 'Étudiez les Signaux IA, le Radar MTF et les Prévisions',
        desc: 'Analysez les niveaux Entrée, TP1, TP2 et Stop-Loss ainsi que le cône de trajectoire.',
      },
      {
        step: '03',
        title: 'Validez sur historique avec le Backtesting Auto-Tune IA',
        desc: 'Contrôlez le Win Rate, le Max Drawdown et le Profit Factor avant de simuler votre ordre.',
      },
    ],
    related: [
      { slug: 'ai-signals', label: 'Fiche dédiée : Signaux IA & R:R' },
      { slug: 'multi-asset-compare', label: 'Fiche dédiée : Multi-Actifs (2 à 6)' },
      { slug: 'ai-backtesting', label: 'Fiche dédiée : Backtesting IA' },
    ],
  },

  'multi-asset-compare': {
    slug: 'multi-asset-compare',
    category: 'Moteur Quant · Comparaison Multi-Actifs, Confrontation & Corrélation',
    title: 'Comparaison Multi-Actifs (2 à 6) : Confrontation Directe & Paniers IA',
    subtitle:
      "Comparez simultanément de 2 à 6 instruments Crypto, Forex et Actions pour isoler la surperformance relative, surveiller les divergences de RSI et éviter les corrélations cachées dans votre portefeuille virtuel.",
    pills: ['2 à 6 Actifs en Simultané', 'Top 4 Crypto • Géants Tech IA • Panier Forex', 'Confrontation & Analyse Comparative'],
    metrics: [
      {
        label: 'Comparaison Simultanée',
        value: '2 à 6 Actifs',
        desc: 'Sélection multi-marchés libre ou paniers thématiques préconfigurés en un clic.',
      },
      {
        label: 'Classes Couvertes',
        value: '3 Univers',
        desc: 'Crypto monnaies (capitalisation globale temps réel), Forex et Actions.',
      },
      {
        label: 'Modes d’Étude',
        value: '2 Moteurs',
        desc: 'Mode Confrontation directe face-à-face et rapport complet d’Analyse Comparative.',
      },
    ],
    blocks: [
      {
        code: 'CMP · 01',
        title: 'Sélection de 2 à 6 Actifs & Paniers Thématiques Prêts',
        desc: 'Construisez votre panier comparatif en quelques secondes ou chargez un groupe sectoriel préconfiguré.',
        bullets: [
          'Paniers rapides en 1 tap : Top 4 Crypto, Géants Tech IA (4) et Panier Forex (4)',
          'Cartes enrichies affichant rang de sélection, sparkline, prix actuel, variation % et RSI en direct',
          'Bandeau récapitulatif flottant (ex. 3/6 actifs comparés) avec boutons Confrontation et Analyse Comparative',
        ],
        screen: {
          src: './screens/multi-asset-compare.png',
          label: 'Comparaison Multi-Actifs · Sélection 2 à 6, Paniers & Confrontation',
        },
      },
      {
        code: 'CMP · 02',
        title: 'Bascule Fluide vers le Terminal Graphique Pro',
        desc: 'Une fois l’actif leader identifié grâce à l’analyse comparative, ouvrez-le directement sur le Terminal Pro.',
        bullets: [
          'Superposition de courbes normalisées (%) pour mesurer la force relative réelle',
          'Inspection approfondie avec les 34 styles de barres, Timeframes 1m–1M et outils SMC',
          'Idéal pour sélectionner l’instrument le plus propre techniquement avant un trade démo',
        ],
        screen: {
          src: './screens/terminal-pro.png',
          label: 'Terminal Pro · Étude Graphique de l’Actif Sélectionné',
          targetSlug: 'terminal-34-styles',
        },
      },
      {
        code: 'CMP · 03',
        title: 'Mode Confrontation & Force Relative RSI',
        desc: 'Comparez objectivement le momentum, la volatilité et le RSI de chaque actif côte à côte.',
        bullets: [
          'Lecture immédiate des écarts de RSI (ex. actif survendu vs actif en accélération)',
          'Mise en évidence du leader de performance et du retardataire au sein d’un même secteur',
          'Réinitialisation instantanée du panier pour tester de nouvelles combinaisons inter-marchés',
        ],
      },
      {
        code: 'CMP · 04',
        title: 'Matrice de Corrélation & Gestion du Risque Portefeuille',
        desc: 'Apprenez à diversifier efficacement vos 10 000 $ virtuels sans cumuler le même risque directionnel.',
        bullets: [
          'Détection des actifs fortement corrélés évoluant dans le même sens au même moment',
          'Croisement Crypto / Actions Tech IA / Devises Forex pour observer les rotations macro',
          'Complément direct des modules Stress Test et What-If d’AMSter-Trade',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Choisissez un panier (Top 4 Crypto, Géants Tech IA, Forex)',
        desc: 'Ou sélectionnez manuellement de 2 à 6 instruments à travers les onglets de marchés.',
      },
      {
        step: '02',
        title: 'Lancez Confrontation ou Analyse Comparative',
        desc: 'Comparez les courbes relatives, les variations % et les niveaux de RSI en simultané.',
      },
      {
        step: '03',
        title: 'Ouvrez l’actif leader sur le Terminal Pro',
        desc: 'Affinez votre point d’entrée virtuel sur le graphique plein écran sans aucun risque financier.',
      },
    ],
    related: [
      { slug: 'terminal-34-styles', label: 'Terminal Pro 34 Styles' },
      { slug: 'ai-screener', label: 'Screener IA & Score /100' },
      { slug: 'explorer-live-news', label: 'Explorateur & News Live' },
    ],
  },

  'ai-predictions': {
    slug: 'ai-predictions',
    category: 'Moteur IA · Analyse Graphique & Prévisions Probabilistes',
    title: 'Explication Graphique IA Détaillée & Cône de Prévisions',
    subtitle:
      "Comprenez le « pourquoi » derrière chaque mouvement de marché grâce à un moteur d'analyse pédagogique qui projette un cône de trajectoire probabiliste et rédige une lecture technique complète.",
    pills: ['Cône de Trajectoire 4H', 'Prévisions & Jauge', 'Momentum, Flux & Cascade R:R'],
    metrics: [
      {
        label: 'Horizon Analytique',
        value: '21 Périodes',
        desc: 'Modélisation conjointe de l’historique récent et du cône probabiliste de trajectoire.',
      },
      {
        label: 'Panneaux Dédiés',
        value: '3 Vues IA',
        desc: 'Prévisions & Jauge, Momentum & Flux et Cascade Risque / Rendement.',
      },
      {
        label: 'Lecture Rédigée',
        value: 'Temps Réel',
        desc: 'Explication claire de la structure EMA, du carnet d’ordres OBI et du RSI.',
      },
    ],
    blocks: [
      {
        code: 'PRE · 01',
        title: 'Objectifs de Prix & Cône de Trajectoire Probabiliste',
        desc: 'Visualisez la projection haussière ou baissière sous forme de cône dynamique directement sous votre graphique.',
        bullets: [
          'Affichage simultané du cours actuel, de la trajectoire centrale et du seuil Stop SL en %',
          'Bascule fluide entre les onglets Prévisions & Jauge, Momentum & Flux et Cascade R:R',
          'Mise à jour continue des niveaux Entrée IA, TP1, TP2 et Stop-Loss au fil des cotations',
        ],
        screen: {
          src: './screens/ai-predictions.png',
          label: 'Prévisions IA · Cône de Trajectoire & Cascade R:R',
        },
      },
      {
        code: 'PRE · 02',
        title: 'Commentaire Technique Rédigé en Langage Clair',
        desc: 'Chaque configuration détectée est accompagnée d’un paragraphe analytique détaillant la structure de marché.',
        bullets: [
          'Analyse de la position du prix face aux moyennes mobiles clés (ex. rejet EMA-20)',
          'Lecture de la pression acheteuse/vendeuse sur le carnet d’ordres (OBI %) et des flux nets',
          'Validation du momentum via RSI(14) pour éviter les entrées à contre-tendance',
        ],
        screen: {
          src: './screens/ai-scanner.png',
          label: 'Synthèse IA · Commentaire Structure, OBI & Momentum',
          targetSlug: 'ai-scanner',
        },
      },
      {
        code: 'PRE · 03',
        title: 'Analyse du Momentum & Déséquilibre des Flux',
        desc: 'Évaluez la vitesse du mouvement et la participation réelle des volumes avant toute prise de position simulée.',
        bullets: [
          'Mesure combinée de l’impulsion directionnelle et du volume relatif (RVOL)',
          'Détection précoce de l’essoufflement haussier ou baissier sur unités 15m, 1H et 4H',
          'Idéal pour apprendre à distinguer une vraie cassure d’un faux départ (fakeout)',
        ],
      },
      {
        code: 'PRE · 04',
        title: 'Cascade Risque / Rendement Pédagogique',
        desc: 'Apprenez à structurer vos objectifs de sortie par paliers progressifs.',
        bullets: [
          'Décomposition de la probabilité d’atteinte entre TP1 conservateur et TP2 étendu',
          'Positionnement logique du Stop d’invalidation au-delà de la structure technique',
          '100 % éducatif : conçu pour l’entraînement méthodique en fonds virtuels',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Sélectionnez votre actif (BTC, ETH, SOL, Actions…)',
        desc: 'Ouvrez le panneau d’analyse IA depuis votre graphique pour charger la structure multi-horizons.',
      },
      {
        step: '02',
        title: 'Inspectez le Cône de Prévisions et la Jauge',
        desc: 'Comparez la projection probabiliste avec vos propres tracés de support et résistance.',
      },
      {
        step: '03',
        title: 'Consultez Momentum & Flux puis Cascade R:R',
        desc: 'Validez la cohérence globale du scénario avant de le tester sur votre portefeuille démo.',
      },
    ],
    related: [
      { slug: 'ai-signals', label: 'Signaux IA & Radar MTF' },
      { slug: 'ai-screener', label: 'Screener IA & Score /100' },
      { slug: 'ai-backtesting', label: 'Backtesting IA Historique' },
    ],
  },

  'ai-signals': {
    slug: 'ai-signals',
    category: 'Moteur IA · Signaux Temps Réel, Radar MTF & Audit R:R',
    title: 'Signaux IA Multi-Horizons : Entrée, TP1 / TP2, Stop-Loss & Audit',
    subtitle:
      "Étudiez des configurations Long et Short structurées avec niveaux d'entrée et de sortie tracés sur le graphique, confluence Radar MTF (15m, 1H, 4H) et statistiques d'audit sur 30 jours.",
    pills: ['Signaux LONG & SHORT', 'Radar MTF (15m • 1H • 4H)', 'Audit IA & Risque R:R'],
    metrics: [
      {
        label: 'Panneaux Analytiques',
        value: '4 Onglets',
        desc: 'Signaux actifs, Radar Multi-Timeframe (MTF), calculateur Risque R:R et Audit IA.',
      },
      {
        label: 'Cibles Graphiques',
        value: 'TP1 & TP2',
        desc: 'Affichage précis de l’Entrée IA, des deux paliers Take-Profit et du Stop-Loss.',
      },
      {
        label: 'Transparence Statistique',
        value: 'Audit 30j',
        desc: 'Suivi ouvert de la confiance moyenne, du Win Rate 30j, du R:R moyen et du biais L/S.',
      },
    ],
    blocks: [
      {
        code: 'SIG · 01',
        title: ' Visualisation Directe Entrée IA, TP1, TP2 & Stop-Loss',
        desc: 'Chaque signal trace automatiquement ses zones de gain et de protection directement sur les chandeliers.',
        bullets: [
          'Bandeau rapide par actif avec sens et indice de confiance (ex. BTC · SHORT 96%, ETH · SHORT 93%)',
          'Filtres instantanés par horizon (TOUS, 15m, 1H, 4H) et par direction (L&S, LONG, SHORT)',
          'Paliers chiffrés au centime près : Entrée IA, TP1 (avec probabilité), TP2 et Stop-Loss',
        ],
        screen: {
          src: './screens/ai-signals.png',
          label: 'Signaux IA · Niveaux SL / Entrée / TP1 / TP2 & Audit 30j',
        },
      },
      {
        code: 'SIG · 02',
        title: 'Explication Détaillée & Projection sous le Signal',
        desc: 'Chaque configuration s’accompagne immédiatement de son cône de trajectoire et de sa cascade R:R.',
        bullets: [
          'Continuité directe entre les niveaux du signal et le module Objectifs de prix & Prévisions IA',
          'Vérification visuelle de l’écart en % jusqu’au Stop SL par rapport au cours actuel',
          'Permet d’étudier pourquoi un ratio Risque/Rendement (ex. 1:2.45) est favorable',
        ],
        screen: {
          src: './screens/ai-predictions.png',
          label: 'Audit Visuel · Cône de Trajectoire & Ratio R:R',
          targetSlug: 'ai-predictions',
        },
      },
      {
        code: 'SIG · 03',
        title: 'Radar MTF (Confluence Multi-Unités de Temps)',
        desc: 'Apprenez à aligner la tendance de fond et le timing d’entrée grâce à la matrice multi-horizons.',
        bullets: [
          'Vérification simultanée de l’alignement technique entre 15m, 1H et 4H',
          'Affichage du Biais Actuel global du marché (répartition Longs vs Shorts actifs)',
          'Filtrage des signaux isolés contre-productifs lors des phases de range',
        ],
      },
      {
        code: 'SIG · 04',
        title: 'Calculateur Risque R:R & Journal d’Audit IA',
        desc: 'Mesurez l’espérance mathématique d’un plan de trading avant de l’exécuter en démo.',
        bullets: [
          'Suivi transparent de la Confiance Moyenne, du Win Rate 30 jours et du R:R Moyen',
          'Simulation de taille de position adaptée à votre portefeuille virtuel de 10 000 $',
          'Outil strictement pédagogique d’aide à la lecture technique (aucun conseil financier)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Filtrez par horizon (15m, 1H, 4H) et biais (Long / Short)',
        desc: 'Sélectionnez les configurations correspondant à votre rythme d’apprentissage.',
      },
      {
        step: '02',
        title: 'Vérifiez la confluence dans Radar MTF et Risque R:R',
        desc: 'Contrôlez l’emplacement du Stop-Loss et des paliers TP1 / TP2 sur le graphique.',
      },
      {
        step: '03',
        title: 'Reproduisez le scénario en simulation sans risque',
        desc: 'Testez l’exécution sur votre portefeuille démo et suivez le résultat dans Audit IA.',
      },
    ],
    related: [
      { slug: 'ai-predictions', label: 'Explication IA & Cône 4H' },
      { slug: 'orders-long-short', label: 'Passage d’Ordres Long / Short' },
      { slug: 'ai-scanner', label: 'Scanner Automatique Live (2s)' },
    ],
  },

  'ai-scanner': {
    slug: 'ai-scanner',
    category: 'Moteur IA · Scanner Automatique Haute Fréquence',
    title: 'Scanner Automatique Live : 540 Marchés Balayés Toutes les 2 Secondes',
    subtitle:
      "Ne manquez plus aucune configuration d'étude : le moteur AutoScanner inspecte 540 marchés en continu (cycle live 2s) pour isoler les cassures, figures chartistes, mouvements de baleines et divergences.",
    pills: ['540 / 540 Marchés Scannés', 'Cycle Scan Live (2s)', 'Cassures • Figures • Baleines • Divergences'],
    metrics: [
      {
        label: 'Univers Surveillé',
        value: '540 / 540',
        desc: 'Inspection intégrale et simultanée des paires et instruments suivis.',
      },
      {
        label: 'Fréquence Moteur',
        value: 'Live (2s)',
        desc: 'Rafraîchissement continu toutes les 2 secondes avec indice de Match %.',
      },
      {
        label: 'Familles Détectées',
        value: '4 Radars',
        desc: 'Cassures de niveaux, Figures chartistes, Flux Baleines et Divergences RSI/MACD.',
      },
    ],
    blocks: [
      {
        code: 'SCN · 01',
        title: 'Radar Temps Réel : Cassures, Figures, Baleines & Divergences',
        desc: 'Filtrez en un geste le flux des détections actives et visualisez immédiatement la configuration sur le graphique.',
        bullets: [
          '4 onglets spécialisés : Radar des détections actives, Calibrage, Flux & Baleines et Auto & Alertes',
          'Tracé automatique du Pivot de Cassure, de la Cible IA, du Stop d’invalidation et du Potentiel %',
          'Note de correspondance algorithmique (ex. Match 93%) et diagnostic complet rédigé sous le graphique',
        ],
        screen: {
          src: './screens/ai-scanner.png',
          label: 'Scanner Automatique · 540/540 Marchés & Cycle Live 2s',
        },
      },
      {
        code: 'SCN · 02',
        title: 'Croisement Instantané avec le Screener IA (/100)',
        desc: 'Combinez la détection événementielle du Scanner avec la notation structurelle du Screener IA.',
        bullets: [
          'Vérification immédiate de la Force Algorithmique (RSI, RVOL, ADX et Carnet OBI)',
          'Validation des seuils Support / Résistance majeurs et des Order Blocks 4H',
          'Double filtrage idéal pour éliminer le bruit de marché pendant vos entraînements',
        ],
        screen: {
          src: './screens/ai-screener.png',
          label: 'Validation Croisée · Screener IA & Force Algorithmique',
          targetSlug: 'ai-screener',
        },
      },
      {
        code: 'SCN · 03',
        title: 'Onglet Flux & Baleines (Orderbook Imbalance)',
        desc: 'Apprenez à lire l’impact des grands volumes et du déséquilibre du carnet d’ordres.',
        bullets: [
          'Mesure du déséquilibre acheteurs/vendeurs (OBI %) sur le carnet institutionnel',
          'Estimation des phases d’accumulation ou de distribution nette en millions de dollars',
          'Compréhension concrète de la liquidité derrière les cassures techniques',
        ],
      },
      {
        code: 'SCN · 04',
        title: 'Calibrage Personnalisé & Alertes Automatiques',
        desc: 'Adaptez la sensibilité du scanner à votre style d’étude (intraday rapide ou swing).',
        bullets: [
          'Réglage du seuil minimal de Match % et sélection des familles de figures suivies',
          'Notifications instantanées dès qu’une cassure ou divergence valide vos critères',
          'Passage direct du radar vers le Terminal Graphique Pro pour simuler votre plan',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Choisissez votre filtre (Cassures, Figures, Baleines…)',
        desc: 'Isolez en un tap la famille de configurations techniques que vous souhaitez étudier.',
      },
      {
        step: '02',
        title: 'Lisez l’analyse automatique du Pivot, Cible et Stop',
        desc: 'Étudiez le commentaire détaillé (EMA, OBI, RSI) généré sous la bougie active.',
      },
      {
        step: '03',
        title: 'Activez vos alertes ou ouvrez le trade en démo',
        desc: 'Suivez l’évolution de la détection en temps réel sans aucun risque financier.',
      },
    ],
    related: [
      { slug: 'ai-screener', label: 'Screener IA & Matrice' },
      { slug: 'ai-signals', label: 'Signaux IA & Radar MTF' },
      { slug: 'terminal-34-styles', label: 'Terminal Pro 34 Styles' },
    ],
  },

  'ai-screener': {
    slug: 'ai-screener',
    category: 'Moteur IA · Screener Multi-Critères & Scoring Algorithmique',
    title: 'Screener IA Avancé : Score /100, Matrice & Force Algorithmique',
    subtitle:
      "Filtrez et hiérarchisez les marchés Crypto, Actions et Or en une fraction de seconde grâce à un score quantitatif sur 100 agrégeant RSI, volume relatif (RVOL), ADX, structure SMC et carnet d'ordres OBI.",
    pills: ['Score Quant Q0–Q100', 'RSI • RVOL • ADX • Carnet OBI', 'Screener • Filtres • Matrice • Radar IA'],
    metrics: [
      {
        label: 'Notation Temps Réel',
        value: 'Score /100',
        desc: 'Indice synthétique (ex. Q98, Score 85/100) qualifiant la clarté directionnelle.',
      },
      {
        label: 'Piliers Quantitatifs',
        value: '4 Facteurs',
        desc: 'Combinaison pondérée RSI, Volume Relatif (RVOL), force ADX et Carnet OBI.',
      },
      {
        label: 'Vues Analytiques',
        value: '4 Modes',
        desc: 'Liste Screener, Filtres sur mesure, Matrice visuelle et Radar IA.',
      },
    ],
    blocks: [
      {
        code: 'SCR · 01',
        title: 'Force Algorithmique (RSI · RVOL · ADX · Carnet OBI)',
        desc: 'Obtenez en un coup d’œil la météo globale du marché et le diagnostic complet de chaque actif sélectionné.',
        bullets: [
          'Bandeau macro temps réel : % Haussiers, RSI Moyen, RVOL Moyen (ex. 1.92x) et Leader IA',
          'Graphique intégré 15m / 1H / 4H / 1D avec seuils automatiques Résistance (RÉS) et Support (SUP)',
          'Détection structurelle (ex. BOS Baissier + Order Block Supply 4H) et barre de Force Algorithmique %',
        ],
        screen: {
          src: './screens/ai-screener.png',
          label: 'Screener IA · Score 85/100, RÉS/SUP & Force Algorithmique',
        },
      },
      {
        code: 'SCR · 02',
        title: 'Univers Multi-Actifs & Listes de Favoris ★',
        desc: 'Naviguez librement entre Crypto, Actions & Or et vos listes personnalisées créées depuis l’accueil.',
        bullets: [
          'Pastilles de sélection rapide : Tous, Crypto, Actions & Or et Favoris ★',
          'Synchronisation fluide avec vos listes d’actifs suivis sur le tableau de bord principal',
          'Comparaison rapide des scores Q (ex. BTC · Q98, SOL · Q98, BNB · Q87, ETH · Q85)',
        ],
        screen: {
          src: './screens/home-dashboard.png',
          label: 'Listes & Univers · Synchronisation avec l’Accueil',
          targetSlug: 'explorer-live-news',
        },
      },
      {
        code: 'SCR · 03',
        title: 'Filtres Multi-Critères Personnalisables',
        desc: 'Créez vos propres combinaisons de filtrage technique pour cibler exactement vos setups d’étude.',
        bullets: [
          'Filtrage par zone de RSI (surachat / survente / neutre) et pic de volume relatif (RVOL)',
          'Sélection par force de tendance ADX et alignement des moyennes mobiles',
          'Sauvegarde instantanée de vos filtres actifs pour vos séances quotidiennes',
        ],
      },
      {
        code: 'SCR · 04',
        title: 'Matrice Comparative & Radar IA',
        desc: 'Visualisez la hiérarchie complète des actifs pour concentrer votre attention sur les leaders du moment.',
        bullets: [
          'Vue Matrice mettant en évidence les divergences de force relative entre actifs',
          'Radar IA isolant les configurations à haute confluence algorithmique',
          'Enchaînement direct avec Explication Graphique IA Détaillée en bas d’écran',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Sélectionnez l’univers (Tous, Crypto, Actions & Or, ★)',
        desc: 'Consultez immédiatement le % d’actifs haussiers, le RVOL moyen et le Leader IA.',
      },
      {
        step: '02',
        title: 'Appliquez vos Filtres ou explorez la Matrice',
        desc: 'Triez les instruments selon leur score /100 et leur Force Algorithmique.',
      },
      {
        step: '03',
        title: 'Inspectez les niveaux RÉS / SUP et le cône IA',
        desc: 'Basculez sur le Terminal Pro ou le Backtesting IA pour tester votre scénario.',
      },
    ],
    related: [
      { slug: 'ai-scanner', label: 'Scanner Automatique 540 Marchés' },
      { slug: 'ai-backtesting', label: 'Backtesting IA & Auto-Tune' },
      { slug: 'plan-pro', label: 'Palier Pro — $14.99 / mois' },
    ],
  },

  'ai-backtesting': {
    slug: 'ai-backtesting',
    category: 'Moteur IA · Backtesting Historique & Optimisation Quant',
    title: 'Backtesting IA : Auto-Tune, Courbe d’Équité, Sharpe & Drawdown',
    subtitle:
      "Validez scientifiquement vos stratégies sur données de marché réelles avant de les jouer en direct : calculez la performance nette, l'Alpha vs Buy & Hold, le Profit Factor et les ratios de Sharpe et Sortino.",
    pills: ['Auto-Tune IA', 'Indice Quant /100', 'Bougies • Équité ($) • Drawdown • Replay'],
    metrics: [
      {
        label: 'Optimisation Paramètres',
        value: 'Auto-Tune IA',
        desc: 'Calibrage intelligent des paramètres de stratégie et notation Indice Quant IA /100.',
      },
      {
        label: 'Métriques de Desk',
        value: '6 Ratios',
        desc: 'Win Rate réel, Profit Factor, Espérance $/trade, Max Drawdown, Sharpe et Sortino.',
      },
      {
        label: 'Inspection Visuelle',
        value: '4 Onglets',
        desc: 'Synthèse complète, Replay pas-à-pas, journal des Trades exécutés et Auto-IA.',
      },
    ],
    blocks: [
      {
        code: 'BCK · 01',
        title: 'Synthèse Quant, Auto-Tune IA & Signaux B/S sur Bougies',
        desc: 'Mesurez instantanément la rentabilité nette et le risque réel d’une stratégie sur 120, 180 ou 260 bougies.',
        bullets: [
          'Stratégies intégrées (EMA Cross Pro, SuperTrend ATR…) sur horizons 15M, 1H, 4H et 1D',
          'Calcul complet : Performance nette %, Capital final, Alpha vs Buy & Hold et Indice Quant IA (Grade)',
          'Graphique interactif Bougies / Équité ($) / Drawdown marquant chaque entrée (▲ B) et sortie (✓ TP)',
        ],
        screen: {
          src: './screens/ai-backtesting.png',
          label: 'Backtesting IA · Synthèse Quant, Ratios & Signaux B/S',
        },
      },
      {
        code: 'BCK · 02',
        title: 'Du Backtest Historique au Portefeuille Démo 10 000 $',
        desc: 'Comparez vos simulations historiques avec la progression réelle de votre portefeuille d’entraînement.',
        bullets: [
          'Même base pédagogique de 10 000 $ pour comparer directement capital backtesté et portefeuille live',
          'Analyse conjointe de l’espérance par trade ($/trade) et du Stop-Loss actif',
          'Transition naturelle du test historique vers l’exécution démo en temps réel',
        ],
        screen: {
          src: './screens/wallet.png',
          label: 'Portefeuille Démo · Application sur Capital 10 000 $',
          targetSlug: 'wallet-10k-card',
        },
      },
      {
        code: 'BCK · 03',
        title: 'Maîtrise du Max Drawdown, Sharpe & Sortino',
        desc: 'Apprenez à juger une stratégie sur sa régularité et sa protection du capital plutôt que sur un seul gain.',
        bullets: [
          'Max Drawdown (% et $) mesurant le creux maximal subi avec Stop-Loss actif',
          'Profit Factor et Ratio R/R vérifiant que les gains couvrent largement les pertes',
          'Ratios de Sharpe et de Sortino évaluant le rendement ajusté à la volatilité',
        ],
      },
      {
        code: 'BCK · 04',
        title: 'Mode Replay, Liste Détaillée des Trades & Calibrage',
        desc: 'Inspectez chaque ordre exécuté par l’algorithme pour comprendre ses forces et ses limites.',
        bullets: [
          'Onglet Replay pour revoir visuellement le déroulement chronologique de la stratégie',
          'Onglet Trades listant chaque ouverture/clôture (gains W vs pertes L)',
          'Bouton Calibrage & Auto-IA pour affiner les moyennes mobiles et filtres ATR',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Choisissez l’actif, la stratégie et la profondeur (120b–260b)',
        desc: 'Sélectionnez par exemple EMA Cross Pro ou SuperTrend ATR sur 15M, 1H, 4H ou 1D.',
      },
      {
        step: '02',
        title: 'Lancez Auto-Tune IA et analysez l’Indice Quant',
        desc: 'Examinez le Win Rate réel, le Profit Factor, le Max Drawdown et l’Alpha vs Buy & Hold.',
      },
      {
        step: '03',
        title: 'Inspectez les courbes Bougies, Équité ($) et Drawdown',
        desc: 'Vérifiez les marqueurs d’exécution ▲ B et ✓ TP puis rejouez la séquence en Replay.',
      },
    ],
    related: [
      { slug: 'ai-signals', label: 'Signaux IA & Risque R:R' },
      { slug: 'ai-screener', label: 'Screener IA Avancé' },
      { slug: 'plan-institutional', label: 'AMSter+ Elite — $24.99 / mois' },
    ],
  },

  'jardel-3d-guides': {
    slug: 'jardel-3d-guides',
    category: 'Modules 09 & 10 · Compagnon 3D « Jardel » & Guides 60 FPS',
    title: 'Compagnon Vocal 3D « Jardel » & Système de Guides Interactifs 60 FPS',
    subtitle:
      "Apprendre le trading technique devient intuitif : le robot 3D flottant « Jardel » analyse l'écran que vous consultez pour vous répondre à l'écrit ou à la voix, complété par des tutoriels gestuels 60 FPS.",
    pills: ['Robot 3D Flottant Contextuel', 'Synthèse Vocale & Chat', 'Guides Spotlight & Main 3D'],
    metrics: [
      {
        label: 'Conscience Écran',
        value: 'Temps Réel',
        desc: 'Jardel connaît la page active et l’actif que vous êtes en train d’étudier.',
      },
      {
        label: 'Modes d’Échange',
        value: '3 Modes',
        desc: 'Bulle contextuelle rapide, panneau de chat complet et synthèse vocale.',
      },
      {
        label: 'Moteur Tutoriel',
        value: '60 FPS',
        desc: 'Découpe lumineuse Spotlight et main 3D reproduisant chaque geste.',
      },
    ],
    blocks: [
      {
        code: 'JAR · 01',
        title: 'Explications Contextuelles & Pédagogie en Temps Réel',
        desc: 'Chaque graphique, indicateur ou détection est traduit en explications claires, sans jargon opaque.',
        bullets: [
          'Détection automatique de l’outil, de l’indicateur ou de l’actif affiché à l’écran',
          'Commentaires pédagogiques détaillant la structure EMA, le carnet d’ordres et le RSI',
          'Bulles contextuelles instantanées, chat complet et écoute vocale mains-libres',
        ],
        screen: {
          src: './screens/ai-scanner.png',
          label: 'Pédagogie Active · Lecture Guidée du Graphique',
          targetSlug: 'ai-predictions',
        },
      },
      {
        code: 'JAR · 02',
        title: 'Hub Centralisé des Guides 60 FPS dès l’Accueil',
        desc: 'Lancez ou relancez à tout moment le parcours interactif dédié à l’écran que vous explorez.',
        bullets: [
          'Accès rapide au Hub des Guides depuis l’icône dédiée en haut du tableau de bord',
          'Découpe lumineuse Spotlight isolant précisément la commande à manipuler',
          'Main 3D animée à 60 FPS montrant le geste exact (tap, glissement, zoom)',
        ],
        screen: {
          src: './screens/home-dashboard.png',
          label: 'Accueil · Accès Rapide au Hub d’Exploration & Guides',
        },
      },
      {
        code: 'JAR · 03',
        title: 'Encyclopédie Financière Omnisciente',
        desc: 'CompanionKnowledgeEncyclopedia transforme chaque concept technique complexe en définition limpide.',
        bullets: [
          'Explication immédiate des 34 styles graphiques (SMC, Footprint, CVD, Renko, Ichimoku…)',
          'Décodage pas-à-pas des ratios Sharpe, Sortino, RVOL, OBI et Risk/Reward',
          'Adapté aussi bien aux grands débutants qu’aux profils étudiant l’Orderflow',
        ],
      },
      {
        code: 'JAR · 04',
        title: '7 Parcours Pratiques Illimités (TutorialHubModal)',
        desc: 'Révisez n’importe quelle fonctionnalité à votre rythme depuis l’Accueil ou Aide & Support.',
        bullets: [
          'Parcours dédiés : Accueil, Actualités, Trading & Graphiques, Portefeuille',
          'Parcours dédiés : Mon Compte, Récompenses et Suite Paramètres',
          'Relance libre et illimitée de chaque tutoriel interactif',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Ouvrez le Hub des Guides au premier lancement',
        desc: 'Suivez la main 3D animée pour prendre en main le graphique et votre premier ordre virtuel.',
      },
      {
        step: '02',
        title: 'Interrogez Jardel 3D directement sur vos graphiques',
        desc: 'Demandez-lui d’expliquer un motif chartiste, le CVD ou le réglage d’un Stop-Loss.',
      },
      {
        step: '03',
        title: 'Activez la synthèse vocale pendant vos analyses',
        desc: 'Écoutez les explications pédagogiques tout en gardant les yeux sur vos bougies.',
      },
    ],
    related: [
      { slug: 'simulator-overview', label: 'Vue d’ensemble du Simulateur' },
      { slug: 'ai-quant-suite', label: 'Suite des 10 Outils IA' },
      { slug: 'security-11-settings', label: 'Aide, FAQ & 11 Paramètres' },
    ],
  },

  'amster-card-rewards': {
    slug: 'amster-card-rewards',
    category: 'Module 08 · Mon Compte, Récompenses & Ma AMSter-Carte 3D',
    title: 'Ma AMSter-Carte 3D Holographique, Trophées XP & Profil Trader',
    subtitle:
      'Mesurez vos progrès pédagogiques depuis votre espace Mon Compte, relevez des défis de discipline, parrainez vos proches et faites évoluer votre carte virtuelle 3D à effet holographique.',
    pills: ['Carte 3D HoloMosaic', 'Améliorations • Parrainage • Récompenses', 'Suivi Winrate % & Niveau XP'],
    metrics: [
      {
        label: 'Rendu Temps Réel',
        value: 'Carte 3D',
        desc: 'Effet holographique ReflectiveCard / HoloMosaic accessible depuis « Ma Carte ».',
      },
      {
        label: 'Espace Membre',
        value: '5 Modules',
        desc: 'Améliorations, Parrainage, Récompenses, Ma Carte et Statistiques Trader.',
      },
      {
        label: 'Statistiques',
        value: 'Winrate %',
        desc: 'Suivi précis du taux de réussite, du nombre de trades et du niveau XP.',
      },
    ],
    blocks: [
      {
        code: 'PRO · 01',
        title: 'Mon Compte : Améliorations, Parrainage, Récompenses & Ma Carte',
        desc: 'Retrouvez au même endroit votre profil personnalisé, vos alertes et vos modules d’évolution.',
        bullets: [
          'Profil complet avec identifiant @utilisateur, notifications « Notifié » et bascule Mode clair',
          'Accès direct aux tuiles Améliorations (Fonctionnalités Premium), Parrainage et Récompenses',
          'Ouverture en un tap de « Ma Carte » 3D holographique (strictement virtuelle et éducative)',
        ],
        screen: {
          src: './screens/profile-account.png',
          label: 'Mon Compte · Profil, Parrainage, Récompenses & Ma Carte',
        },
      },
      {
        code: 'PRO · 02',
        title: 'Progression du Capital Simulé & Discipline Trader',
        desc: 'L’évolution de votre profil et de votre carte 3D valorise la régularité de votre entraînement.',
        bullets: [
          'Suivi de la courbe de progression depuis 10 000 $ et ratio Gains / Pertes clôturés',
          'Badges et trophées récompensant le respect du Stop-Loss et la gestion du risque',
          'Génération de carte de profil élégante à partager (ShareProfileSheet)',
        ],
        screen: {
          src: './screens/wallet.png',
          label: 'Performance Simulée · Courbe d’Équité & Gains Clôturés',
          targetSlug: 'wallet-10k-card',
        },
      },
      {
        code: 'PRO · 03',
        title: 'Défis Pédagogiques & Paliers d’Expérience (XP)',
        desc: 'Restez motivé grâce à des objectifs structurés centrés sur la méthode analytique.',
        bullets: [
          'Défis réguliers (respect systématique du Stop-Loss, séries maîtrisées, diversification)',
          'Trophées et paliers d’expérience (XP) déblocables au fil des séances',
          'Apprentissage ludique sans aucune incitation au risque financier réel',
        ],
      },
      {
        code: 'PRO · 04',
        title: 'Programme de Parrainage & Paliers AMSter+',
        desc: 'Invitez vos amis à s’entraîner et débloquez davantage d’outils graphiques et IA.',
        bullets: [
          'Lien d’invitation intégré dans la carte « Parrainage — Invitez vos amis »',
          'Accès aux paliers AMSter+ Starter ($6.99), Pro ($14.99) et Elite ($24.99)',
          'Module d’évaluation rapide de l’application (RateAppSheet)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Ouvrez l’onglet Profil (Mon Compte)',
        desc: 'Personnalisez vos informations, vos notifications de signaux et votre thème d’affichage.',
      },
      {
        step: '02',
        title: 'Explorez Récompenses, Parrainage et Améliorations',
        desc: 'Gagnez de l’XP en appliquant une gestion du risque rigoureuse sur vos trades virtuels.',
      },
      {
        step: '03',
        title: 'Faites évoluer Ma AMSter-Carte 3D holographique',
        desc: 'Débloquez les finitions supérieures au fil de votre progression éducative.',
      },
    ],
    related: [
      { slug: 'wallet-10k-card', label: 'Portefeuille Virtuel 10 000 $' },
      { slug: 'security-11-settings', label: 'Sécurité PIN & 11 Paramètres' },
      { slug: 'plan-pro', label: 'Palier Pro — $14.99 / mois' },
    ],
  },

  'security-11-settings': {
    slug: 'security-11-settings',
    category: 'Modules 01 & 11 · Démarrage, Sécurité & 11 Modules Paramètres',
    title: 'VaultSplash, Sécurité Biométrique / PIN & Suite des 11 Paramètres',
    subtitle:
      "Dès l'ouverture du coffre-fort animé VaultSplash jusqu'au suivi de tickets techniques AT-XXXX, AMSter-Trade offre une architecture cloud sécurisée et un contrôle granulaire sur vos préférences et vos données.",
    pills: ['PIN 4 Chiffres & Biométrie', '5 Devises (USD • EUR • GBP • CHF • XOF)', '11 Modules de Réglages'],
    metrics: [
      {
        label: 'Suite Paramètres',
        value: '11 Modules',
        desc: 'Profil, Sécurité, Notifications, Thèmes, Devises, Aide, IA, RGPD, CGU et Support.',
      },
      {
        label: 'Devises d’Affichage',
        value: '5 Devises',
        desc: 'Conversion d’affichage instantanée en USD, EUR, GBP, CHF ou Franc CFA (XOF).',
      },
      {
        label: 'Protection Données',
        value: 'JSON & .txt',
        desc: 'Export JSON des données personnelles, contrôle du cache et CGU téléchargeables.',
      },
    ],
    blocks: [
      {
        code: 'SEC · 01',
        title: 'Gestion du Profil, Alertes Signaux & Mode Clair / Sombre',
        desc: 'Pilotez vos informations personnelles, vos préférences de notifications et l’apparence de l’application en un geste.',
        bullets: [
          'Gestion directe des informations personnelles et de la confidentialité de localisation',
          'Activation instantanée des Notifications (Alertes de prix & Signaux IA)',
          'Interrupteur fluide Mode clair / Mode sombre et accès aux 11 réglages via l’icône engrenage',
        ],
        screen: {
          src: './screens/profile-account.png',
          label: 'Mon Compte & Réglages · Alertes, Thème & Informations',
        },
      },
      {
        code: 'SEC · 02',
        title: 'Splash Animé, VaultSplash & Synchronisation Cloud',
        desc: 'Une expérience d’accueil sécurisée associée à une sauvegarde temps réel de votre progression.',
        bullets: [
          'Écrans d’introduction AnimatedSplash et coffre-fort interactif VaultSplash',
          'Connexion Email/Mot de passe ou Google avec synchronisation Firestore instantanée',
          'Retrouvez intactes vos listes d’actifs, vos tracés et votre portefeuille virtuel',
        ],
        screen: {
          src: './screens/home-dashboard.png',
          label: 'Session Synchronisée · Portefeuille & Listes Cloud',
        },
      },
      {
        code: 'SEC · 03',
        title: 'Verrouillage PIN 4 Chiffres, 2FA & Biométrie',
        desc: 'Protégez l’accès local à votre espace d’entraînement sur mobile.',
        bullets: [
          'AppLockOverlay : verrouillage par code PIN confidentiel à 4 chiffres',
          'Déverrouillage biométrique rapide et double authentification (2FA)',
          'Procédure sécurisée de récupération du code PIN et conversion 5 devises (USD, EUR, GBP, CHF, XOF)',
        ],
      },
      {
        code: 'SEC · 04',
        title: 'Support IA, Tickets AT-XXXX & Conformité RGPD',
        desc: 'Une transparence juridique totale et une assistance technique intégrée.',
        bullets: [
          'FAQ interactive, glossaire complet, lanceur de guides et Assistance IA',
          'Création et suivi de tickets support numérotés (AT-XXXX) avec diagnostic auto',
          'Politique de Confidentialité (14 art. + export JSON) et CGU (8 art. + export .txt)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Configurez votre sécurité dans PasswordView',
        desc: 'Activez votre code PIN à 4 chiffres et la protection biométrique.',
      },
      {
        step: '02',
        title: 'Choisissez votre thème et votre devise (USD, EUR, XOF…)',
        desc: 'Personnalisez l’affichage et vos seuils de notifications depuis Mon Compte.',
      },
      {
        step: '03',
        title: 'Gardez la maîtrise complète de vos données',
        desc: 'Exportez vos données en JSON ou réinitialisez votre profil local à tout moment.',
      },
    ],
    related: [
      { slug: 'amster-card-rewards', label: 'Mon Compte & Ma Carte 3D' },
      { slug: 'wallet-10k-card', label: 'Portefeuille 10 000 $ & Exports' },
      { slug: 'jardel-3d-guides', label: 'Guides Interactifs & Jardel 3D' },
    ],
  },

  'plan-standard': {
    slug: 'plan-standard',
    category: 'AMSter+ · Formule Starter ($6.99 / mois ou $59.99 / an)',
    title: 'AMSter+ Starter — $6.99 / mois : 12 / 33 Avantages Pro & 7j Offerts',
    subtitle:
      'Passez au niveau supérieur avec 16 styles de graphiques (Heikin Ashi, Renko, Kagi, P&F), 5 indicateurs par graphique, 2 graphiques simultanés et 20 alertes de prix actives.',
    pills: ['$6.99/mois ou $59.99/an', '12 / 33 Avantages Pro', '7 Jours d’Essai Offerts'],
    metrics: [
      {
        label: 'Avantages Débloqués',
        value: '12 / 33',
        desc: '16 styles de graphiques (Classiques + Pro) et 5 indicateurs par graphique.',
      },
      {
        label: 'Multi-Graphiques',
        value: '2 Vues',
        desc: '2 graphiques simultanés et 20 alertes de prix actives.',
      },
      {
        label: 'Essai Gratuit',
        value: '7 Jours',
        desc: '0 $ débité aujourd’hui · Annulable en 1 clic pendant les 7 jours d’essai.',
      },
    ],
    blocks: [
      {
        code: 'STR · 01',
        title: '16 Styles de Graphiques (Classiques + Pro) & 5 Indicateurs',
        desc: 'Accédez aux représentations graphiques Pro essentielles pour filtrer le bruit de marché.',
        bullets: [
          'Graphiques Pro : Heikin Ashi Pro, Briques Renko Pro, Kagi, Point & Figure, Baseline Pivot, Zone HLC, Bollinger Squeeze',
          'Indicateurs Pro & Flux : Ichimoku Pro, SuperTrend, VWAP, Ruban 8 EMA (jusqu’à 5 par graphique)',
          '2 graphiques simultanés (Multi-Graphiques), comparaison multi-actifs et 20 alertes de prix actives',
        ],
        screen: {
          src: './screens/terminal-pro.png',
          label: 'Starter · Terminal Pro Plein Écran & 16 Styles',
          targetSlug: 'terminal-34-styles',
        },
      },
      {
        code: 'STR · 02',
        title: 'Comparaison Multi-Actifs (2 à 6) & Paniers Sectoriels',
        desc: 'Comparez de 2 à 6 instruments simultanément et suivez rigoureusement vos performances démo.',
        bullets: [
          'Comparaison Multi-Actifs débloquée : Top 4 Crypto, Géants Tech IA et Panier Forex',
          'Modes Confrontation directe et Analyse Comparative avec RSI en temps réel',
          'Export avancé des performances, cartes de partage et 7j d’essai offerts ($6.99/mois)',
        ],
        screen: {
          src: './screens/multi-asset-compare.png',
          label: 'Starter · Comparaison Multi-Actifs (2 à 6) Incluse',
          targetSlug: 'multi-asset-compare',
        },
      },
      {
        code: 'STR · 03',
        title: 'Outils de Tendances, Calques & Aimant OHLC',
        desc: 'Tracez vos plans techniques avec précision chirurgicale.',
        bullets: [
          'Outils de tendances avancés : Canaux parallèles, Fourches & Fourches de Schiff',
          'Gestionnaire de calques, alignement précis et aimant OHLC',
          'Modèles d’indicateurs, stratégies & détection automatique de chandeliers',
        ],
      },
      {
        code: 'STR · 04',
        title: 'Conditions Souples & 7 Jours Offerts',
        desc: 'Testez librement tous les outils Starter avant tout engagement.',
        bullets: [
          'Tarif flexible : $6.99 / mois (USD) ou $59.99 / an',
          '0 $ débité aujourd’hui · Annulable en 1 clic pendant les 7 jours d’essai',
          'Simulateur éducatif 100 % virtuel sans courtier (No Broker)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Ouvrez AMSter-Trade sur Google Play',
        desc: 'Accédez à la tuile « Améliorations » depuis l’onglet Mon Compte.',
      },
      {
        step: '02',
        title: 'Sélectionnez Starter ($6.99/mois ou $59.99/an)',
        desc: 'Profitez des 7 jours d’essai offerts (0 $ débité aujourd’hui) pour tester les 12 avantages Pro.',
      },
      {
        step: '03',
        title: 'Entraînez-vous sur 2 graphiques simultanés',
        desc: 'Combinez Heikin Ashi Pro, Renko, SuperTrend et vos 20 alertes sur votre capital virtuel de 10 000 $.',
      },
    ],
    related: [
      { slug: 'plan-pro', label: 'Comparer avec Pro ($14.99 • 23/33)' },
      { slug: 'plan-institutional', label: 'Comparer avec Elite ($24.99 • 33/33)' },
      { slug: 'terminal-34-styles', label: 'Détail du Terminal Graphique' },
    ],
  },

  'plan-pro': {
    slug: 'plan-pro',
    category: 'AMSter+ Populaire ★ · Formule Pro ($14.99 / mois ou $139.99 / an)',
    title: 'AMSter+ Pro — $14.99 / mois : 23 / 33 Avantages Pro, SMC & Screener IA',
    subtitle:
      "L'arsenal complet : 27 styles de graphiques (SMC, Footprint, Volume Profile HD, CVD, Ichimoku, Killzones), Screener IA Avancé, Scanner Chartiste, 4 graphiques simultanés et 100 alertes.",
    pills: ['$14.99/mois ou $139.99/an', '23 / 33 Avantages Pro • Populaire ★', '7 Jours d’Essai Offerts'],
    metrics: [
      {
        label: 'Avantages Débloqués',
        value: '23 / 33',
        desc: '27 styles de graphiques (+ Flux & Orderflow) et 15 indicateurs par graphique.',
      },
      {
        label: 'Multi-Graphiques',
        value: '4 Vues',
        desc: '4 graphiques simultanés synchronisés et 100 alertes de prix actives.',
      },
      {
        label: 'Essai Gratuit',
        value: '7 Jours',
        desc: '0 $ débité aujourd’hui · Annulable en 1 clic pendant les 7 jours d’essai.',
      },
    ],
    blocks: [
      {
        code: 'PRO · 01',
        title: 'Screener IA Avancé, Smart Money SMC & Orderflow',
        desc: 'Débloquez le filtrage algorithmique multi-actifs et la lecture institutionnelle des structures BOS / Order Blocks.',
        bullets: [
          'Screener IA Avancé avec Score /100, Force Algorithmique (RSI · RVOL · ADX · OBI) et Matrice',
          'Smart Money Concepts complets : OB, FVG, BOS, CHoCH, Liquidité et zones Premium/Discount',
          '27 styles incluant Volume Profile HD, Footprint Bid/Ask, Flux Delta CVD, Market Profile TPO et Killzones ICT',
        ],
        screen: {
          src: './screens/ai-screener.png',
          label: 'Formule Pro · Screener IA Avancé & Structure SMC',
          targetSlug: 'ai-screener',
        },
      },
      {
        code: 'PRO · 02',
        title: 'Scanner Automatique de Figures & Heatmap de Liquidation',
        desc: 'Surveillez 540 marchés en direct (cycle 2s) pour repérer cassures, figures chartistes et poches de liquidité.',
        bullets: [
          'Scanner Automatique en direct : Cassures, Figures, Baleines et Divergences',
          'Heatmap de Liquidation en temps réel & 100 alertes de prix actives',
          'Plein écran double-tap & synchronisation jusqu’à 4 graphiques simultanés',
        ],
        screen: {
          src: './screens/ai-scanner.png',
          label: 'Formule Pro · Scanner Automatique Live (540 Marchés)',
          targetSlug: 'ai-scanner',
        },
      },
      {
        code: 'PRO · 03',
        title: 'Suite Complète Gann, Fibonacci, Harmoniques & Elliott',
        desc: 'Tous les outils géométriques avancés pour disséquer les cycles de marché.',
        bullets: [
          'Suite complète Gann & Fibonacci (Retracements, Arcs, Spirales)',
          'Motifs harmoniques, Vagues d’Elliott et Cycles de temps',
          'VWAP ancré & Profil de volume à plage fixe sur vos zones clés',
        ],
      },
      {
        code: 'PRO · 04',
        title: 'Formule Populaire ★ & 7 Jours d’Essai Offerts',
        desc: 'Le meilleur équilibre puissance / prix pour approfondir l’analyse technique et Orderflow.',
        bullets: [
          'Tarif : $14.99 / mois (USD) ou $139.99 / an avec 7j d’essai offerts',
          '0 $ débité aujourd’hui · Annulable en 1 clic pendant l’essai',
          'Entraînement 100 % virtuel sans courtier sur capital démo de 10 000 $',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Téléchargez AMSter-Trade sur Google Play',
        desc: 'Ouvrez la section « Améliorations » depuis Mon Compte.',
      },
      {
        step: '02',
        title: 'Activez Pro ($14.99/mois ou $139.99/an)',
        desc: 'Démarrez vos 7 jours d’essai gratuit (annulable en 1 clic) pour débloquer 23 / 33 avantages Pro.',
      },
      {
        step: '03',
        title: 'Exploitez Screener IA, Scanner Live & 4 graphiques',
        desc: 'Combinez Footprint, CVD, Smart Money Concepts et Heatmap de Liquidation sans risque.',
      },
    ],
    related: [
      { slug: 'plan-institutional', label: 'Comparer avec Elite ($24.99 • 33/33)' },
      { slug: 'ai-screener', label: 'Détail du Screener IA' },
      { slug: 'ai-scanner', label: 'Détail du Scanner Live 2s' },
    ],
  },

  'plan-institutional': {
    slug: 'plan-institutional',
    category: 'AMSter+ Master ★ · Formule Elite ($24.99 / mois ou $229.99 / an)',
    title: 'AMSter+ Elite — $24.99 / mois : Accès Intégral 33 / 33, Signaux & Backtesting IA',
    subtitle:
      'Puissance maximale sans limite : tous les 34 styles de graphiques (Radar Baleines, Wyckoff IA, SuperTrend AI), Signaux IA dédiés, Backtesting Auto-Tune IA, Dark Pool, 8 graphiques simultanés et alertes illimitées.',
    pills: ['$24.99/mois ou $229.99/an', 'Accès Intégral (33/33) • Master ★', '7 Jours d’Essai Offerts'],
    metrics: [
      {
        label: 'Accès Intégral',
        value: '33 / 33',
        desc: 'Tous les 34 styles de graphiques (+ IA & Exclusifs) déverrouillés sans aucune limite.',
      },
      {
        label: 'Station Multi-Chart',
        value: '8 Vues',
        desc: '8 graphiques simultanés, indicateurs illimités et alertes illimitées en temps réel.',
      },
      {
        label: 'Essai Gratuit',
        value: '7 Jours',
        desc: '0 $ débité aujourd’hui · Annulable en 1 clic pendant les 7 jours d’essai.',
      },
    ],
    blocks: [
      {
        code: 'ELT · 01',
        title: 'Analyse IA Instantanée, Signaux IA Dédiés & Coach Personnalisé',
        desc: 'Bénéficiez de la lecture algorithmique temps réel avec niveaux TP1 / TP2 / SL, Radar MTF et cône de prévisions.',
        bullets: [
          'Signaux IA dédiés en temps réel avec Audit 30j, Radar MTF et Risque R:R',
          'Explication Graphique IA Détaillée et cône probabiliste sur chaque actif',
          'Compagnon 3D « Jardel » permanent & Ton Coach IA Personnalisé',
        ],
        screen: {
          src: './screens/ai-signals.png',
          label: 'Formule Elite · Signaux IA Temps Réel & Audit R:R',
          targetSlug: 'ai-signals',
        },
      },
      {
        code: 'ELT · 02',
        title: 'Backtesting IA Auto-Tune, Dark Pool, Corrélation & Stress Test',
        desc: 'L’intégralité des simulateurs quantitatifs et institutionnels d’AMSter-Trade déverrouillée sans plafond.',
        bullets: [
          'Backtesting IA complet avec Auto-Tune, Indice Quant /100, Sharpe, Sortino et Bar Replay',
          'Dark Pool Simulator (Flux Institutionnels) & Matrice de Corrélation Multi-Actifs avancée',
          'Stress Test de portefeuille & Mode What-If face aux chocs extrêmes de marché',
        ],
        screen: {
          src: './screens/ai-backtesting.png',
          label: 'Formule Elite · Backtesting IA Auto-Tune & Ratios Quant',
          targetSlug: 'ai-backtesting',
        },
      },
      {
        code: 'ELT · 03',
        title: 'Tous les 34 Styles : IA, Exclusifs & Radar Baleines',
        desc: 'Débloquez les 7 styles exclusifs IA et baleines en plus des 27 styles de la formule Pro.',
        bullets: [
          'Graphiques IA & Exclusifs : SuperTrend AI, Cycle de Wyckoff IA, Elliott & Fibonacci, Harmonique XABCD, Éventail de Gann',
          'Graphiques Flux Baleines & Orderbook : Radar Baleines Orderflow, Heatmap Liquidité & Stop-Hunt',
          '8 graphiques simultanés, indicateurs illimités par graphique & alertes illimitées',
        ],
      },
      {
        code: 'ELT · 04',
        title: 'Expérience Master ★ Sans Limite & 7 Jours Offerts',
        desc: 'Le palier ultime d’AMSter+ pour maîtriser l’analyse quantitative en environnement simulé.',
        bullets: [
          'Tarif : $24.99 / mois (USD) ou $229.99 / an',
          '0 $ débité aujourd’hui · Annulable en 1 clic pendant les 7 jours d’essai',
          '100 % simulateur éducatif en fonds virtuels (aucun courtier / No Broker)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Ouvrez AMSter-Trade depuis Google Play',
        desc: 'Rendez-vous dans « Améliorations » et sélectionnez l’onglet Elite (Master ★).',
      },
      {
        step: '02',
        title: 'Activez vos 7 jours d’essai offerts ($24.99/mois ou $229.99/an)',
        desc: 'Débloquez immédiatement l’Accès Intégral (33/33) avec 0 $ débité aujourd’hui.',
      },
      {
        step: '03',
        title: 'Exploitez les 34 styles, Signaux IA, Backtesting & Dark Pool',
        desc: 'Combinez Radar Baleines, Coach IA personnalisé, Backtesting Auto-Tune et Stress Test sur fonds virtuels.',
      },
    ],
    related: [
      { slug: 'ai-backtesting', label: 'Détail du Backtesting IA' },
      { slug: 'ai-signals', label: 'Détail des Signaux IA' },
      { slug: 'plan-pro', label: 'Comparer avec Pro ($14.99 • 23/33)' },
    ],
  },
}

export function isValidFeatureSlug(val: string): val is FeatureSlug {
  return Object.prototype.hasOwnProperty.call(FEATURE_CATALOG, val)
}
