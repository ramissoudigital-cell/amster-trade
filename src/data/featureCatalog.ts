export type FeatureSlug =
  | 'simulator-overview'
  | 'terminal-34-styles'
  | 'orders-long-short'
  | 'explorer-live-news'
  | 'wallet-10k-card'
  | 'ai-quant-suite'
  | 'jardel-3d-guides'
  | 'amster-card-rewards'
  | 'security-11-settings'
  | 'plan-standard'
  | 'plan-pro'
  | 'plan-institutional'

export interface FeatureDetailData {
  slug: FeatureSlug
  category: string
  title: string
  subtitle: string
  pills: string[]
  metrics: { label: string; value: string; desc: string }[]
  blocks: { code: string; title: string; desc: string; bullets: string[] }[]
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
        desc: 'Prévisions, Signaux TP/SL, Screener, Backtesting, Heatmap Liquidation et Dark Pool.',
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
      },
      {
        code: 'MOD · 02',
        title: 'Passage d’Ordres Long / Short & Gestion du Risque',
        desc: 'Exécutez vos stratégies au marché ou par ordre limite comme sur un desk professionnel, mais 100 % en fonds fictifs.',
        bullets: [
          'Devises virtuelles USD, USDT ou EUR et effet de levier réglable de 0x à 100x',
          'Configuration automatique ou manuelle du Take-Profit (TP) et Stop-Loss (SL)',
          'Surveillance continue du PnL et des exécutions en arrière-plan',
        ],
      },
      {
        code: 'MOD · 03',
        title: 'Assistant 3D « Jardel » & Guides 60 FPS',
        desc: 'Ne restez jamais bloqué devant un indicateur technique grâce à un accompagnement pédagogique interactif permanent.',
        bullets: [
          'Robot 3D contextuel avec bulles explicatives, chat complet et synthèse vocale',
          'Encyclopédie financière expliquant chaque fonction en temps réel',
          'Tutoriels Spotlight 60 FPS avec main 3D reproduisant les gestes',
        ],
      },
      {
        code: 'MOD · 04',
        title: 'Sécurité Cloud, Biométrie & Ma AMSter-Carte 3D',
        desc: 'Vos progrès, préférences et historiques virtuels sont protégés et valorisés au fil de votre apprentissage.',
        bullets: [
          'Connexion Email/Google avec synchronisation Firestore, code PIN et biométrie',
          'Carte virtuelle 3D holographique évolutive selon votre progression',
          'Aucune carte bancaire requise pour réaliser des transactions simulées',
        ],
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
        title: 'Les 34 Styles de Visualisation',
        desc: 'Basculez instantanément entre les représentations classiques, structurelles et institutionnelles.',
        bullets: [
          'Classiques : Bougies japonaises, Bougies creuses, Heikin Ashi, Ligne, Aire, Baseline, OHLC, Renko, Kagi, Point & Figure, Line Break',
          'Analyse Pro & IA : Smart Money Concepts (SMC), SuperTrend AI, Nuage Ichimoku, Radar Baleines, Killzones',
          'Flux & Liquidité : Volume Profile HD, Heatmap de liquidité, Footprint, Cumulative Volume Delta (CVD)',
        ],
      },
      {
        code: 'CHART · 02',
        title: 'Bibliothèque de 100+ Indicateurs & Overlays',
        desc: 'Détectez automatiquement les configurations techniques et créez vos propres superpositions visuelles.',
        bullets: [
          '23 stratégies complètes préconfigurées prêtes à étudier',
          'Détection automatique de 46 motifs de bougies et figures chartistes',
          '12 modèles de profils de volume (IndicatorTemplates) & OverlayCreator personnalisé',
        ],
      },
      {
        code: 'CHART · 03',
        title: 'Suite Complète de Dessin Géométrique',
        desc: 'Tracez vos plans de trading avec une précision chirurgicale et organisez vos tracés par calques.',
        bullets: [
          'Lignes de tendance, rayons, canaux parallèles et Fourches de Schiff',
          'Outils complets de Fibonacci (retracements, extensions, arcs, cercles, spirales, fuseaux)',
          'Outils de Gann (éventails, boîtes, grilles), formes éditables, retournement et gestionnaire de calques',
        ],
      },
      {
        code: 'CHART · 04',
        title: 'Multi-Chart (2 à 8) & Entraînement Bar Replay',
        desc: 'Travaillez en multi-unités de temps et rejouez les séances passées pour affiner vos entrées.',
        bullets: [
          '9 Timeframes : 1m, 5m, 15m, 30m, 1H, 4H, 1J, 1S, 1M',
          'MultiChartLayout : de 2 à 8 graphiques synchronisés sur le même écran',
          'Bar Replay : lecture historique bougie par bougie avec contrôle de vitesse',
        ],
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
      { slug: 'orders-long-short', label: 'Ordres Long / Short & TP/SL' },
      { slug: 'ai-quant-suite', label: 'Suite 10 Outils IA & Quant' },
      { slug: 'plan-pro', label: 'Voir le Palier Pro (14.99$)' },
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
        title: 'Ordres au Marché & Ordres Limites',
        desc: 'Entraînez-vous à entrer immédiatement au prix courant ou à placer des ordres d’attente sur vos zones clés.',
        bullets: [
          'Achat (Buy / Long) pour jouer la hausse et Vente (Sell / Short) pour jouer la baisse',
          'Choix instantané du capital engagé en USD, USDT ou EUR',
          'Curseur d’effet de levier pédagogique de 0x (au comptant) jusqu’à 100x',
        ],
      },
      {
        code: 'ORD · 02',
        title: 'Take-Profit, Stop-Loss & Ratio Risque / Rendement',
        desc: 'Intégrez la discipline de gestion du risque avant chaque validation d’ordre.',
        bullets: [
          'Configuration automatique ou manuelle des seuils Take-Profit (TP) et Stop-Loss (SL)',
          'Calcul instantané du ratio Risque / Rendement (Risk/Reward) et du gain/perte potentiel',
          'Visualisation claire du prix de liquidation estimé avant ouverture',
        ],
      },
      {
        code: 'ORD · 03',
        title: 'Moteur d’Arrière-Plan & PnL Latent en Direct',
        desc: 'Vos positions ouvertes restent actives et surveillées même lorsque vous consultez un autre écran.',
        bullets: [
          'Actualisation en continu du PnL latent ($ et %) dans PositionsPanel',
          'Exécution fidèle des ordres Limites, TP, SL et Liquidations en temps réel',
          'Modification ou clôture partielle/totale en un geste',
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
        title: 'Verrouillez votre Stop-Loss et votre Take-Profit',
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
      { slug: 'ai-quant-suite', label: 'Signaux IA & Stress Test' },
    ],
  },

  'explorer-live-news': {
    slug: 'explorer-live-news',
    category: 'Modules 02 & 07 · Explorateur Multi-Actifs & Actualités Live',
    title: 'Explorateur de Marchés en Direct & Flux d’Actualités Temps Réel',
    subtitle:
      'Retrouvez sur un seul tableau de bord l’ensemble des classes d’actifs simulées ainsi qu’un agrégateur d’actualités financières en direct pour relier analyse fondamentale et technique.',
    pills: ['Crypto • Forex • Actions • Matières 1res', 'Recherche & Tri Instantanés', 'Agrégateur News & Read Later'],
    metrics: [
      {
        label: 'Classes d’Actifs',
        value: '4 Pôles',
        desc: 'Crypto (WebSocket direct), Forex, Actions internationales et Matières premières.',
      },
      {
        label: 'Thématiques News',
        value: '5 Flux',
        desc: 'Actualités Crypto, Bourse, Forex, Macroéconomie et Intelligence Artificielle.',
      },
      {
        label: 'Navigation Rapide',
        value: 'Menu +',
        desc: 'Raccourcis directs vers Graphique, Portefeuille, Carte 3D, Jardel et Guides.',
      },
    ],
    blocks: [
      {
        code: 'EXP · 01',
        title: 'Accueil & Aperçu Global (HomeDashboard)',
        desc: 'Visualisez immédiatement l’état de votre portefeuille virtuel dès l’ouverture.',
        bullets: [
          'Affichage du solde global en temps réel et de la variation sur 24 heures',
          'Centre de notifications rapides (NotificationDashboard)',
          'Barre d’actions rapides & Menu + vers tous les outils clés',
        ],
      },
      {
        code: 'EXP · 02',
        title: 'Explorateur Multi-Marchés & Fiches Actifs',
        desc: 'Filtrez, triez et inspectez chaque instrument avant d’ouvrir son graphique.',
        bullets: [
          'Filtres rapides : Favoris, Crypto, Forex, Actions, Matières premières',
          'Recherche instantanée par nom/ticker et tri par performance ou volume',
          'Fiche détaillée CryptoDetail avec statistiques complètes et accès direct au graphique',
        ],
      },
      {
        code: 'EXP · 03',
        title: 'Agrégateur d’Actualités en Direct (InvestmentsDashboard)',
        desc: 'Suivez les catalyseurs macroéconomiques et sectoriels qui font bouger les marchés.',
        bullets: [
          'Flux temps réel couvrant Crypto, Bourse, Forex, Macroéconomie et IA',
          'Filtrage par catégorie et recherche ciblée par mot-clé ou ticker',
          'Lecteur d’article complet intégré sans quitter l’application',
        ],
      },
      {
        code: 'EXP · 04',
        title: 'Liste de Lecture Read Later & Veille',
        desc: 'Construisez votre propre bibliothèque d’analyses et d’articles pédagogiques.',
        bullets: [
          'Sauvegarde en un clic dans vos favoris de lecture (Read Later)',
          'Partage rapide d’articles pertinents',
          'Idéal pour préparer vos séances de simulation hebdomadaires',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Filtrez les marchés par classe ou performance',
        desc: 'Repérez les actifs les plus volatils ou vos instruments favoris depuis l’explorateur.',
      },
      {
        step: '02',
        title: 'Consultez les actualités associées au ticker',
        desc: 'Comprenez le contexte macroéconomique grâce au lecteur d’actualités intégré.',
      },
      {
        step: '03',
        title: 'Basculez en un tap vers le Terminal Graphique Pro',
        desc: 'Ouvrez directement la fiche actif sur le graphique pour préparer votre scénario virtuel.',
      },
    ],
    related: [
      { slug: 'terminal-34-styles', label: 'Terminal Graphique 34 Styles' },
      { slug: 'wallet-10k-card', label: 'Portefeuille Virtuel 10 000 $' },
      { slug: 'jardel-3d-guides', label: 'Assistant Vocal 3D « Jardel »' },
    ],
  },

  'wallet-10k-card': {
    slug: 'wallet-10k-card',
    category: 'Module 06 · Portefeuille Virtuel & Rapports',
    title: 'Portefeuille Virtuel Rechargeable de 10 000 $ & Exports CSV / JSON',
    subtitle:
      'Apprenez à gérer un capital réaliste de 10 000 $ en fonds 100 % fictifs, suivez votre marge libre à la seconde près et exportez vos relevés complets pour analyser votre progression.',
    pills: ['Capital Démo 10 000 $', 'Recharge & Reset en 1 Clic', 'Export Relevés CSV / JSON'],
    metrics: [
      {
        label: 'Dotation Initiale',
        value: '10 000 $',
        desc: 'Fonds strictement virtuels dédiés à l’entraînement sans aucun dépôt bancaire.',
      },
      {
        label: 'Sécurité Éducative',
        value: 'Illimitée',
        desc: 'Rechargement instantané sous 10 000 $ ou remise à zéro complète à tout moment.',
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
        title: 'Comptabilité Temps Réel du Capital',
        desc: 'Chaque variation de vos positions ouvertes met à jour vos indicateurs de portefeuille.',
        bullets: [
          'Suivi simultané du capital total, de la marge engagée et de la marge libre',
          'Séparation claire des gains cumulés et des pertes cumulées',
          'Affichage multi-devises paramétrable (USD, EUR, GBP, CHF, XOF)',
        ],
      },
      {
        code: 'WAL · 02',
        title: 'Rechargement Instantané & Réinitialisation',
        desc: 'Ne soyez jamais bloqué après un test de stratégie risqué ou un choc de marché simulé.',
        bullets: [
          'Bouton de rechargement immédiat dès que le solde passe sous 10 000 $',
          'Option de réinitialisation complète du compte à 10 000 $ pour repartir d’une feuille blanche',
          'Zéro frais, zéro carte bancaire, 100 % pédagogique',
        ],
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
        title: 'Auditez vos gains et pertes dans WalletDashboard',
        desc: 'Filtrez votre historique pour identifier vos configurations les plus rentables.',
      },
      {
        step: '03',
        title: 'Exportez vos relevés ou réinitialisez en 1 clic',
        desc: 'Sauvegardez vos résultats en CSV/JSON avant de lancer une nouvelle campagne d’entraînement.',
      },
    ],
    related: [
      { slug: 'orders-long-short', label: 'Passage d’Ordres Long / Short' },
      { slug: 'amster-card-rewards', label: 'Ma AMSter-Carte 3D & XP' },
      { slug: 'ai-quant-suite', label: 'Simulateur What-If & Stress Test' },
    ],
  },

  'ai-quant-suite': {
    slug: 'ai-quant-suite',
    category: 'Module 05 · Suite de 10 Outils d’Analyse IA & Quantitatifs',
    title: 'Les 10 Moteurs d’Analyse IA, Backtesting & Liquidité Institutionnelle',
    subtitle:
      "AMSter-Trade met à la disposition des apprenants une suite complète de 10 outils quantitatifs et d'intelligence artificielle pour analyser les probabilités, tester des stratégies sur historique et visualiser les flux cachés.",
    pills: ['IA Prédictive & Signaux TP/SL', 'Backtesting & Screener', 'Heatmap Liquidation & Dark Pool'],
    metrics: [
      {
        label: 'Outils Spécialisés',
        value: '10+',
        desc: 'De la prévision probabiliste jusqu’au Stress Test de portefeuille.',
      },
      {
        label: 'Validation Historique',
        value: 'Winrate %',
        desc: 'Backtesting IA complet avec courbe d’équité simulée.',
      },
      {
        label: 'Microstructure',
        value: 'Orderflow',
        desc: 'Heatmap des liquidations à levier et détection Dark Pool simulée.',
      },
    ],
    blocks: [
      {
        code: 'IA · 01',
        title: 'Analyse IA, IA Prédictive & Signaux TP / SL',
        desc: 'Obtenez une lecture structurée des tendances, niveaux clés et scénarios probabilistes.',
        bullets: [
          'AIAnalysisPanel : prévision multi-horizons, jauge de risque, niveaux Support/Pivot/Résistance et scénarios Haussier/Baissier',
          'AIPredictivePanel : projection probabiliste de trajectoire de prix',
          'AISignals : détection d’opportunités pédagogiques avec niveaux TP et SL suggérés',
        ],
      },
      {
        code: 'IA · 02',
        title: 'Auto-Scanner, Screener Avancé & Alertes Prix',
        desc: 'Balayez des dizaines d’actifs en une fraction de seconde selon vos critères techniques.',
        bullets: [
          'AutoScanner : repérage automatique des cassures de structure et divergences',
          'AdvancedScreener : filtrage multi-critères (RSI, tendance, volatilité, volume)',
          'AlertsPanel : alertes intelligentes sur seuils de prix avec notifications instantanées',
        ],
      },
      {
        code: 'IA · 03',
        title: 'Backtesting IA, Heatmap Liquidation & Dark Pool',
        desc: 'Plongez dans les outils utilisés par les salles de marchés quantitatives.',
        bullets: [
          'BacktestingIA : test de stratégies sur données historiques avec courbe d’équité et Winrate',
          'LiquidationHeatmapPanel : visualisation des zones de concentration des liquidations à levier',
          'DarkPoolSimulatorPanel : étude pédagogique des flux institutionnels et blocs d’ordres cachés',
        ],
      },
      {
        code: 'IA · 04',
        title: 'Simulateur What-If, Stress Test & Corrélation',
        desc: 'Mesurez la résilience de votre portefeuille virtuel face aux événements extrêmes.',
        bullets: [
          'WhatIfPanel & StressTestPanel : simulation d’impact de chocs de marché sur votre capital',
          'MultiAssetComparison : comparaison directe de performance relative',
          'MultiAssetCorrelationPanel : matrice de corrélation pour éviter le sur-risque caché',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Scannez le marché avec Auto-Scanner & Screener',
        desc: 'Identifiez rapidement les actifs présentant une configuration technique claire.',
      },
      {
        step: '02',
        title: 'Croisez Analyse IA, Heatmap et Backtesting',
        desc: 'Vérifiez la validité historique de votre idée et repérez les zones de liquidité.',
      },
      {
        step: '03',
        title: 'Passez votre portefeuille au Stress Test',
        desc: 'Validez la solidité de votre allocation virtuelle avant d’exécuter votre simulation.',
      },
    ],
    related: [
      { slug: 'plan-pro', label: 'AMSter+ Pro — $14.99 / mois' },
      { slug: 'plan-institutional', label: 'AMSter+ Elite — $24.99 / mois' },
      { slug: 'terminal-34-styles', label: 'Terminal Pro 34 Styles' },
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
        title: 'Robot 3D Interactif Conscient du Contexte',
        desc: 'FloatingCompanion & CompanionContextCollector accompagnent votre navigation sans jamais gêner vos graphiques.',
        bullets: [
          'Détection automatique de l’outil, de l’indicateur ou de l’actif affiché à l’écran',
          'Animations 3D fluides et présence discrète activable en un tap',
          'Adapté aussi bien aux grands débutants qu’aux utilisateurs explorant l’Orderflow',
        ],
      },
      {
        code: 'JAR · 02',
        title: 'Encyclopédie Omnisciente & Synthèse Vocale',
        desc: 'CompanionKnowledgeEncyclopedia transforme chaque terme financier complexe en explication limpide.',
        bullets: [
          'Bulles contextuelles instantanées (CompanionSpeechBubble) sur chaque module',
          'Conversation approfondie dans CompanionChatPanel',
          'Écoute mains-libres grâce au moteur vocal CompanionVoiceService',
        ],
      },
      {
        code: 'JAR · 03',
        title: 'Moteur de Guides Interactifs 60 FPS (TutorialEngine)',
        desc: 'Apprenez par la pratique grâce à un guidage visuel étape par étape directement sur l’interface réelle.',
        bullets: [
          'Découpe lumineuse précise (TutorialSpotlight) isolant la commande à utiliser',
          'Main 3D animée (TutorialHand) montrant exactement le geste ou le clic',
          'Cartes explicatives adaptatives (TutorialTooltip) claires et concises',
        ],
      },
      {
        code: 'JAR · 04',
        title: 'Hub Centralisé des Guides (TutorialHubModal)',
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
      'Mesurez vos progrès pédagogiques avec un tableau de bord Trader complet, débloquez des défis d’apprentissage et faites évoluer votre carte virtuelle 3D à effet holographique.',
    pills: ['Carte 3D HoloMosaic', 'Suivi Winrate % & Niveau XP', 'Défis, Trophées & Parrainage'],
    metrics: [
      {
        label: 'Rendu Temps Réel',
        value: 'Carte 3D',
        desc: 'Effet holographique ReflectiveCard / HoloMosaic réactif à l’inclinaison.',
      },
      {
        label: 'Progression',
        value: 'XP & Badges',
        desc: 'Défis de discipline, trophées déblocables et paliers de maîtrise.',
      },
      {
        label: 'Statistiques',
        value: 'Winrate %',
        desc: 'Suivi précis du taux de réussite, du nombre de trades et du niveau Trader.',
      },
    ],
    blocks: [
      {
        code: 'PRO · 01',
        title: 'Ma AMSter-Carte Virtuelle 3D (CardDashboard)',
        desc: 'Un objet 3D interactif emblématique qui reflète visuellement votre parcours sur le simulateur.',
        bullets: [
          'Rendu holographique interactif (ReflectiveCard & HoloMosaic)',
          'Design évolutif selon la progression de votre capital virtuel',
          'Strictement virtuelle et éducative (aucune fonction de paiement bancaire)',
        ],
      },
      {
        code: 'PRO · 02',
        title: 'Tableau de Bord Trader & Partage de Profil',
        desc: 'Visualisez d’un coup d’œil la régularité et la qualité de votre entraînement.',
        bullets: [
          'Calcul automatique du Winrate %, nombre total de simulations et niveau atteint',
          'Collection de badges récompensant la gestion du risque',
          'Génération de carte de profil élégante à partager (ShareProfileSheet)',
        ],
      },
      {
        code: 'PRO · 03',
        title: 'Défis Pédagogiques & Récompenses XP (RewardsDashboard)',
        desc: 'Restez motivé grâce à des objectifs structurés centrés sur la méthode et la discipline.',
        bullets: [
          'Défis réguliers (respect systématique du Stop-Loss, séries positives, diversification)',
          'Trophées et paliers d’expérience (XP) déblocables',
          'Apprentissage ludique sans aucune incitation au risque financier réel',
        ],
      },
      {
        code: 'PRO · 04',
        title: 'Parrainage & Paliers d’Amélioration',
        desc: 'Invitez d’autres apprenants et personnalisez votre environnement analytique.',
        bullets: [
          'Code et lien de parrainage personnalisés intégrés au profil',
          'Accès aux paliers AMSter+ Starter ($6.99), Pro ($14.99) et Elite ($24.99)',
          'Module d’évaluation rapide de l’application (RateAppSheet)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Consultez votre tableau de bord ProfileDashboard',
        desc: 'Analysez votre taux de réussite (Winrate %) et vos statistiques de discipline.',
      },
      {
        step: '02',
        title: 'Relevez les défis pédagogiques dans RewardsDashboard',
        desc: 'Gagnez de l’XP en appliquant une gestion du risque rigoureuse sur vos trades virtuels.',
      },
      {
        step: '03',
        title: 'Faites évoluer votre AMSter-Carte 3D holographique',
        desc: 'Débloquez les finitions supérieures au fil de votre progression éducative.',
      },
    ],
    related: [
      { slug: 'wallet-10k-card', label: 'Portefeuille Virtuel 10 000 $' },
      { slug: 'plan-pro', label: 'Palier Pro — 14.99$ / mois' },
      { slug: 'jardel-3d-guides', label: 'Compagnon 3D « Jardel »' },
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
        title: 'Splash Animé, VaultSplash & Cloud Auth',
        desc: 'Une expérience d’accueil soignée associée à une synchronisation temps réel fiable.',
        bullets: [
          'Écrans d’introduction AnimatedSplash et coffre-fort interactif VaultSplash',
          'Connexion Email/Mot de passe ou Google (GoogleAuthBottomSheet)',
          'Synchronisation cloud temps réel de votre progression via Firestore',
        ],
      },
      {
        code: 'SEC · 02',
        title: 'Verrouillage PIN, 2FA & Biométrie',
        desc: 'Protégez l’accès local à votre espace d’entraînement sur mobile comme sur ordinateur.',
        bullets: [
          'AppLockOverlay : verrouillage par code PIN confidentiel à 4 chiffres',
          'Déverrouillage biométrique rapide et double authentification (2FA)',
          'Procédure sécurisée de récupération du code PIN (PinRecoveryModal)',
        ],
      },
      {
        code: 'SEC · 03',
        title: 'Personnalisation : Thèmes, 5 Devises & Alertes',
        desc: 'Adaptez l’ergonomie visuelle et régionale d’AMSter-Trade à vos habitudes.',
        bullets: [
          'Bascule instantanée entre Mode Clair, Mode Sombre et Thème Système',
          'Choix de la langue, du fuseau horaire et de la devise (USD, EUR, GBP, CHF, XOF)',
          'Paramétrage fin des notifications push, alertes sonores et variations de marché',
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
        desc: 'Personnalisez l’affichage et vos seuils de notifications dans SettingsDashboard.',
      },
      {
        step: '03',
        title: 'Gardez la maîtrise complète de vos données',
        desc: 'Exportez vos données en JSON ou réinitialisez votre profil local à tout moment.',
      },
    ],
    related: [
      { slug: 'simulator-overview', label: 'Vue d’ensemble du Simulateur' },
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
        title: '16 Styles de Graphiques (Classiques + Pro)',
        desc: 'Accédez aux représentations graphiques Pro essentielles pour filtrer le bruit de marché.',
        bullets: [
          'Graphiques Pro : Heikin Ashi Pro, Briques Renko Pro, Kagi, Point & Figure',
          'Graphiques Structure & Tendance : Baseline Pivot, Zone HLC, Bandes, Bollinger Squeeze',
          'Comparaison Multi-Actifs directement sur le graphique',
        ],
      },
      {
        code: 'STR · 02',
        title: '5 Indicateurs par Graphique & Modèles',
        desc: 'Combinez vos indicateurs favoris et détectez automatiquement les configurations clés.',
        bullets: [
          'Indicateurs Pro & Flux : Ichimoku Pro, SuperTrend, VWAP, Ruban 8 EMA',
          'Modèles d’indicateurs, stratégies & détection automatique de chandeliers',
          '2 graphiques simultanés (Multi-Graphiques) et 20 alertes de prix actives',
        ],
      },
      {
        code: 'STR · 03',
        title: 'Outils de Tendances, Calques & Partage',
        desc: 'Tracez vos plans techniques avec précision chirurgicale.',
        bullets: [
          'Outils de tendances avancés : Canaux parallèles, Fourches & Fourches de Schiff',
          'Gestionnaire de calques, alignement, aimant OHLC & cartes de partage de trades',
          'Export avancé des performances & historique complet des simulations',
        ],
      },
      {
        code: 'STR · 04',
        title: 'Portefeuille Virtuel 10 000 $ & 7 Jours Offerts',
        desc: 'Entraînez-vous sans aucun risque financier réel sur AMSter-Trade.',
        bullets: [
          'Tarif flexible : $6.99 / mois (USD) ou $59.99 / an',
          '0 $ débité aujourd’hui · Annulable en 1 clic pendant les 7 jours d’essai',
          'Simulateur 100 % virtuel sans courtier (No Broker)',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Ouvrez AMSter-Trade sur Google Play',
        desc: 'Accédez à l’écran Passer à AMSter+ depuis votre profil.',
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
    title: 'AMSter+ Pro — $14.99 / mois : 23 / 33 Avantages Pro, SMC & Orderflow',
    subtitle:
      "L'arsenal complet : 27 styles de graphiques (SMC, Footprint, Volume Profile HD, CVD, Ichimoku, Killzones), 15 indicateurs par graphique, 4 graphiques simultanés et 100 alertes.",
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
        title: '27 Styles Graphiques : Flux, Volume & Orderflow',
        desc: 'Tout Starter inclus + la lecture complète des volumes et carnets d’ordres.',
        bullets: [
          'Graphiques Flux & Volume : Volume Dynamique HD, Volume Profile HD, VWAP Institutionnel, Flux Delta CVD',
          'Graphiques Orderflow & Profils : Footprint Bid/Ask, Lettres R & T Market Profile TPO, Killzones ICT',
          'Graphiques Pro Avancés : Smart Money SMC, Nuage Ichimoku Pro, Ruban 8 EMA, Boîtes de Darvas',
        ],
      },
      {
        code: 'PRO · 02',
        title: 'Smart Money Concepts, Gann, Fibonacci & Elliott',
        desc: 'Tous les outils géométriques et institutionnels pour disséquer la structure de marché.',
        bullets: [
          'Smart Money Concepts complets : OB, FVG, BOS, CHoCH, Liquidité, zones Premium/Discount',
          'Suite complète Gann & Fibonacci (Retracements, Arcs, Spirales)',
          'Motifs harmoniques, Vagues d’Elliott, Cycles de temps, VWAP ancré & Profil de volume',
        ],
      },
      {
        code: 'PRO · 03',
        title: 'Scanner Chartiste, Heatmap Liquidation & Screener IA',
        desc: 'Repérez instantanément les zones de liquidité et les cassures techniques.',
        bullets: [
          'Scanner Automatique de figures chartistes en direct',
          'Heatmap de Liquidation en temps réel',
          'Screener IA Avancé multi-critères & 100 alertes de prix actives',
        ],
      },
      {
        code: 'PRO · 04',
        title: '4 Graphiques Synchronisés & 7 Jours Offerts',
        desc: 'Passez en plein écran double-tap avec synchronisation multi-unités de temps.',
        bullets: [
          'Plein écran double-tap & synchronisation Multi-Graphiques (jusqu’à 4 vues)',
          'Tarif : $14.99 / mois (USD) ou $139.99 / an avec 7j d’essai offerts',
          'Entraînement 100 % virtuel sans courtier sur capital démo de 10 000 $',
        ],
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Téléchargez AMSter-Trade sur Google Play',
        desc: 'Ouvrez la section Passer à AMSter+ depuis l’application.',
      },
      {
        step: '02',
        title: 'Activez Pro ($14.99/mois ou $139.99/an)',
        desc: 'Démarrez vos 7 jours d’essai gratuit (annulable en 1 clic) pour débloquer 23 / 33 avantages Pro.',
      },
      {
        step: '03',
        title: 'Analysez l’Orderflow sur 4 graphiques simultanés',
        desc: 'Exploitez Footprint, CVD, Smart Money Concepts et la Heatmap de Liquidation sans risque.',
      },
    ],
    related: [
      { slug: 'plan-institutional', label: 'Comparer avec Elite ($24.99 • 33/33)' },
      { slug: 'plan-standard', label: 'Comparer avec Starter ($6.99 • 12/33)' },
      { slug: 'ai-quant-suite', label: 'Explorer les Outils IA & Quant' },
    ],
  },

  'plan-institutional': {
    slug: 'plan-institutional',
    category: 'AMSter+ Master ★ · Formule Elite ($24.99 / mois ou $229.99 / an)',
    title: 'AMSter+ Elite — $24.99 / mois : Accès Intégral 33 / 33, IA & Dark Pool',
    subtitle:
      'Puissance maximale sans limite : tous les 34 styles de graphiques (Radar Baleines, Wyckoff IA, SuperTrend AI, Heatmap), indicateurs et alertes illimités, 8 graphiques simultanés et suite IA complète.',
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
        title: 'Tous les 34 Styles : IA, Exclusifs & Radar Baleines',
        desc: 'Débloquez les 7 styles exclusifs IA et baleines en plus des 27 styles de la formule Pro.',
        bullets: [
          'Graphiques IA & Exclusifs : SuperTrend AI, Cycle de Wyckoff IA, Elliott & Fibonacci, Harmonique XABCD, Éventail de Gann',
          'Graphiques Flux Baleines & Orderbook : Radar Baleines Orderflow, Heatmap Liquidité & Stop-Hunt',
          '8 graphiques simultanés, indicateurs illimités par graphique & alertes illimitées',
        ],
      },
      {
        code: 'ELT · 02',
        title: 'Analyse IA Instantanée, Signaux IA & Coach Personnalisé',
        desc: 'Bénéficiez de l’accompagnement IA complet en temps réel sur chacun de vos graphiques.',
        bullets: [
          'Analyse IA instantanée des graphiques & Signaux IA dédiés en temps réel',
          'Compagnon & Assistant IA permanent contextualisé (« Jardel »)',
          'Ton Coach IA Personnalisé pour perfectionner votre discipline',
        ],
      },
      {
        code: 'ELT · 03',
        title: 'Backtesting IA, Dark Pool, Corrélation & Stress Test',
        desc: 'L’intégralité des simulateurs institutionnels et quantitatifs d’AMSter-Trade.',
        bullets: [
          'Backtesting IA & Bar Replay historique complet',
          'Dark Pool Simulator (Flux Institutionnels) & Corrélation Multi-Actifs avancée',
          'Stress Test de portefeuille & Mode What-If face aux chocs de marché',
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
        desc: 'Rendez-vous dans Passer à AMSter+ et sélectionnez l’onglet Elite (Master ★).',
      },
      {
        step: '02',
        title: 'Activez vos 7 jours d’essai offerts ($24.99/mois ou $229.99/an)',
        desc: 'Débloquez immédiatement l’Accès Intégral (33/33) avec 0 $ débité aujourd’hui.',
      },
      {
        step: '03',
        title: 'Exploitez les 34 styles, 8 graphiques et le Dark Pool',
        desc: 'Combinez Radar Baleines, Coach IA personnalisé, Backtesting IA et Stress Test sur fonds virtuels.',
      },
    ],
    related: [
      { slug: 'plan-pro', label: 'Comparer avec Pro ($14.99 • 23/33)' },
      { slug: 'plan-standard', label: 'Comparer avec Starter ($6.99 • 12/33)' },
      { slug: 'ai-quant-suite', label: 'Détail des Outils IA & Quant' },
    ],
  },
}

export function isValidFeatureSlug(val: string): val is FeatureSlug {
  return Object.prototype.hasOwnProperty.call(FEATURE_CATALOG, val)
}
