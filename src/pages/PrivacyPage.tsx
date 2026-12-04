import { ArrowUpRightIcon } from '../components/Icons'
import { Eyebrow } from '../components/Primitives'
import { scrollToSection } from '../lib/scroll'

const PRIVACY_ARTICLES: {
  id: string
  title: string
  paragraphs: string[]
  bullets?: { bold?: string; text: string }[]
  contactEmail?: string
}[] = [
  {
    id: 'priv-1',
    title: '1. Introduction',
    paragraphs: [
      "AMSter-Trade est une plateforme de simulation de trading. Cette politique explique comment nous collectons, utilisons et protégeons vos informations dans le cadre de l'utilisation de notre simulateur éducatif.",
    ],
  },
  {
    id: 'priv-2',
    title: "2. Autorisations de l'appareil",
    paragraphs: ['AMSter-Trade peut demander certaines autorisations afin de fournir ses fonctionnalités :'],
    bullets: [
      { bold: 'Notifications :', text: 'pour vous alerter des changements de marché simulés.' },
      { bold: 'Stockage local :', text: 'pour sauvegarder vos préférences et historiques de trading virtuel.' },
      { bold: 'Biométrie :', text: "pour sécuriser l'accès à l'application." },
    ],
  },
  {
    id: 'priv-3',
    title: '3. Simulateur Uniquement',
    paragraphs: [
      "AMSter-Trade est strictement un simulateur de trading et non un courtier financier (broker). Aucune donnée financière réelle (carte bancaire, compte en banque) n'est collectée pour réaliser des transactions, puisque tous les échanges se font en fonds virtuels.",
    ],
  },
  {
    id: 'priv-4',
    title: '4. Données Collectées',
    paragraphs: ['Nous pouvons collecter les données suivantes :'],
    bullets: [
      { text: 'Informations de profil (nom, email, photo)' },
      { text: "Préférences de l'application (thème, langue, actifs favoris)" },
      { text: 'Historique des transactions virtuelles' },
    ],
  },
  {
    id: 'priv-5',
    title: '5. Utilisation des Données',
    paragraphs: ['Les données collectées sont utilisées pour :'],
    bullets: [
      { text: "Fournir les fonctionnalités de base de l'application" },
      { text: "Personnaliser votre expérience (recommandations d'actifs)" },
      { text: 'Améliorer nos services et la sécurité' },
      { text: 'Analyser vos performances de trading virtuel' },
    ],
  },
  {
    id: 'priv-6',
    title: '6. Cookies et technologies similaires',
    paragraphs: [
      "Nous pouvons utiliser des cookies ou technologies similaires afin d'améliorer l'expérience utilisateur, mémoriser certaines préférences et analyser l'utilisation de nos services.",
    ],
  },
  {
    id: 'priv-7',
    title: '7. Sécurité',
    paragraphs: ['Mesures de sécurité mises en place :'],
    bullets: [
      { text: 'Vos données personnelles sont stockées de manière sécurisée localement.' },
      {
        text: "Les données sont transmises et stockées à l'aide de mesures de sécurité adaptées visant à protéger les informations des utilisateurs contre tout accès non autorisé.",
      },
      { text: "L'accès biométrique ou par code PIN reste strictement confidentiel." },
    ],
  },
  {
    id: 'priv-8',
    title: '8. Prévention de la fraude',
    paragraphs: [
      'Nous pouvons utiliser certaines informations afin de prévenir les activités frauduleuses, protéger les utilisateurs et garantir la sécurité de la plateforme.',
    ],
  },
  {
    id: 'priv-9',
    title: '9. Partage des Données',
    paragraphs: [
      'Nous ne vendons ni ne partageons vos données personnelles à des tiers à des fins de marketing sans votre consentement explicite.',
    ],
  },
  {
    id: 'priv-10',
    title: '10. Conservation des données',
    paragraphs: [
      "Les données personnelles sont conservées aussi longtemps que nécessaire pour fournir les services d'AMSter-Trade, respecter nos obligations légales, résoudre les litiges et appliquer nos accords.",
    ],
  },
  {
    id: 'priv-11',
    title: '11. Suppression du compte',
    paragraphs: [
      "Les utilisateurs peuvent supprimer ou réinitialiser leurs données directement depuis les contrôles de confidentialité dans l'application ou en contactant notre équipe d'assistance.",
    ],
  },
  {
    id: 'priv-12',
    title: '12. Vos Droits',
    paragraphs: ["En tant qu'utilisateur d'AMSter-Trade, vous avez les droits suivants :"],
    bullets: [
      { text: 'Accéder à vos données et les exporter en JSON' },
      { text: 'Mettre à jour vos informations de profil' },
      { text: 'Supprimer vos données locales à tout moment' },
      { text: 'Gérer vos préférences de notification' },
    ],
  },
  {
    id: 'priv-13',
    title: '13. Modification de cette politique',
    paragraphs: [
      "Nous pouvons mettre à jour cette politique de confidentialité à tout moment. Les modifications importantes seront communiquées aux utilisateurs via l'application.",
    ],
  },
  {
    id: 'priv-14',
    title: '14. Contact',
    paragraphs: ["Pour toute question concernant cette politique, n'hésitez pas à nous contacter :"],
    contactEmail: 'contact@amster-trade.com',
  },
]

const HIGHLIGHTS = [
  {
    eyebrow: 'Simulateur Uniquement',
    title: 'Zéro donnée bancaire',
    desc: "AMSter-Trade n'est pas un courtier financier : tous les échanges se font exclusivement en fonds virtuels.",
  },
  {
    eyebrow: 'Confidentialité',
    title: 'Aucune vente à des tiers',
    desc: 'Nous ne vendons ni ne partageons vos données personnelles à des fins marketing sans consentement explicite.',
  },
  {
    eyebrow: 'Contrôle Utilisateur',
    title: 'Export JSON & Suppression',
    desc: 'Exportez vos données en JSON, réinitialisez ou supprimez votre profil et vos données locales à tout moment.',
  },
] as const

export function PrivacyPage({ onBackHome }: { onBackHome: () => void }) {
  return (
    <section aria-label="Politique de confidentialité AMSter-Trade" className="pb-16 sm:pb-24">
      {/* Solo Hero */}
      <div className="solo-cyclorama rounded-b-[1.5rem] pt-22 pb-12 sm:rounded-b-card sm:pt-34 sm:pb-22">
        <div className="shell flex flex-col items-start gap-4 px-4 sm:gap-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/80 px-4 py-2 text-xs font-semibold text-[#111111] shadow-xs backdrop-blur-md transition-colors hover:border-accent"
          >
            <span aria-hidden="true">←</span> Retour à l&apos;accueil
          </button>

          <Eyebrow live>Simulateur Éducatif · Les 14 Articles Officiels</Eyebrow>

          <h1 className="max-w-[22ch] text-[1.85rem] font-bold leading-[1.09] tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-[4.1rem]">
            Politique de Confidentialité — AMSter-Trade
          </h1>

          <p className="max-w-3xl text-sm leading-relaxed text-[#111111]/72 sm:text-lg">
            AMSter-Trade est une plateforme de simulation de trading 100 % virtuelle. Retrouvez ci-dessous
            l&apos;intégralité des 14 articles officiels intégrés dans l&apos;application expliquant comment nous
            collectons, utilisons et protégeons vos informations.
          </p>

          <div className="mt-1 flex flex-wrap gap-2 sm:mt-2 sm:gap-2.5">
            {[
              'Simulateur Uniquement (No Broker)',
              'Aucune Donnée Bancaire',
              'DPO : contact@amster-trade.com',
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#111111] sm:px-4 sm:py-2"
              >
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent-deep" />
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Highlights + Sticky TOC + All 14 Verbatim Articles */}
      <div className="shell px-4 pt-12 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="rounded-card-sm bg-ink p-5 text-white sm:p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.05em] text-accent">{h.eyebrow}</span>
              <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">{h.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">{h.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-10 lg:grid-cols-12 lg:items-start">
          {/* Mobile Collapsible TOC (< 1024px) */}
          <details className="rounded-card-sm border border-line bg-surface p-4 lg:hidden">
            <summary className="cursor-pointer text-xs font-bold uppercase tracking-[0.06em] text-accent-deep">
              Sommaire rapide des 14 articles ▾
            </summary>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
              {PRIVACY_ARTICLES.map((art) => (
                <li key={art.id}>
                  <a
                    href={`#${art.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      ;(e.currentTarget.closest('details') as HTMLDetailsElement | null)?.removeAttribute('open')
                      scrollToSection(art.id)
                    }}
                    className="block rounded-lg px-2 py-1.5 text-[#111111]/80 hover:bg-surface-2"
                  >
                    {art.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          {/* Desktop Sticky Sidebar Table of Contents (>= 1024px) */}
          <aside
            aria-label="Sommaire des 14 articles"
            className="hidden rounded-card-sm border border-line bg-surface p-6 lg:sticky lg:top-24 lg:col-span-4 lg:block"
          >
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-accent-deep">Les 14 Articles</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {PRIVACY_ARTICLES.map((art) => (
                <li key={art.id}>
                  <a
                    href={`#${art.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(art.id)
                    }}
                    className="block rounded-lg px-2.5 py-1.5 text-[#111111]/75 transition-colors hover:bg-surface-2 hover:text-[#111111]"
                  >
                    {art.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* All 14 Official Articles */}
          <div className="flex flex-col gap-4 sm:gap-6 lg:col-span-8">
            {PRIVACY_ARTICLES.map((art) => (
              <article
                key={art.id}
                id={art.id}
                className="scroll-mt-10 rounded-card-sm border border-line bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:p-9"
              >
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#111111] sm:text-2xl">{art.title}</h2>

                {art.paragraphs.map((p, idx) => (
                  <p key={idx} className="mt-2.5 text-sm leading-relaxed text-[#111111]/78 sm:mt-3 sm:text-base">
                    {p}
                  </p>
                ))}

                {art.bullets && (
                  <ul className="mt-3.5 flex flex-col gap-2 pl-1 text-sm leading-relaxed text-[#111111]/80 sm:mt-4 sm:gap-2.5 sm:text-base">
                    {art.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-deep" />
                        <span>
                          {b.bold && <strong className="font-semibold text-[#111111]">{b.bold} </strong>}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {art.contactEmail && (
                  <>
                    <p className="mt-3 text-sm font-semibold break-all text-accent-deep sm:text-base">
                      Email (DPO) :{' '}
                      <a href={`mailto:${art.contactEmail}`} className="underline hover:text-[#111111]">
                        {art.contactEmail}
                      </a>
                    </p>
                    <div className="mt-5">
                      <a
                        href={`mailto:${art.contactEmail}`}
                        className="inline-flex max-w-full items-center gap-2.5 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-xs font-medium text-white transition-transform hover:scale-[1.02] sm:gap-3 sm:pl-6 sm:text-sm"
                      >
                        <span className="truncate">Écrire à {art.contactEmail}</span>
                        <span
                          aria-hidden="true"
                          className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm text-ink sm:size-9 sm:text-base"
                        >
                          <ArrowUpRightIcon />
                        </span>
                      </a>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
