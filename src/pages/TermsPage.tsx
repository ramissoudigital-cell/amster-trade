import { ArrowRightIcon } from '../components/Icons'
import { Eyebrow } from '../components/Primitives'
import { scrollToSection } from '../lib/scroll'

const TERMS_ARTICLES: {
  id: string
  title: string
  body: string
}[] = [
  {
    id: 'terms-1',
    title: '1. Acceptation des Conditions',
    body: "En accédant ou en utilisant AMSter-Trade (« la Plateforme »), vous acceptez d'être lié par ces Conditions d'utilisation. Si vous n'acceptez pas une partie quelconque de ces conditions, vous n'êtes pas autorisé à accéder au Service.",
  },
  {
    id: 'terms-2',
    title: '2. Description du Service',
    body: "AMSter-Trade est un simulateur de trading à des fins éducatives et d'analyse technique. Nous ne sommes PAS un courtier (broker) financier ou une plateforme de trading réel. Aucune transaction réelle avec de l'argent ou des cryptomonnaies n'est effectuée sur la plateforme.",
  },
  {
    id: 'terms-3',
    title: '3. Avertissement sur les Risques',
    body: 'Les performances passées ou simulées sur AMSter-Trade ne garantissent pas les résultats futurs dans des conditions de trading réelles. Le trading comporte des risques importants de perte en capital.',
  },
  {
    id: 'terms-4',
    title: '4. Comptes Utilisateurs',
    body: "Lorsque vous configurez votre profil sur notre plateforme, vous êtes responsable de la confidentialité de votre code PIN et de vos paramètres d'accès.",
  },
  {
    id: 'terms-5',
    title: '5. Fonds Virtuels',
    body: "Les fonds affichés sur AMSter-Trade sont entièrement virtuels et n'ont aucune valeur monétaire réelle. Ils ne peuvent en aucun cas être retirés, échangés ou transférés en dehors de la plateforme.",
  },
  {
    id: 'terms-6',
    title: '6. Données de Marché',
    body: "Bien que nous nous efforcions de fournir des cotations réalistes pour l'entraînement, AMSter-Trade ne garantit pas l'exactitude ou l'exhaustivité des données à des fins de décision financière réelle.",
  },
  {
    id: 'terms-7',
    title: '7. Résiliation',
    body: 'Vous pouvez cesser d’utiliser la plateforme et réinitialiser vos données à tout moment depuis les paramètres de confidentialité.',
  },
  {
    id: 'terms-8',
    title: '8. Modifications',
    body: 'Nous nous réservons le droit de mettre à jour ces Conditions à tout moment afin de refléter les évolutions fonctionnelles de la plateforme.',
  },
]

const TERMS_HIGHLIGHTS = [
  {
    eyebrow: 'Simulateur Éducatif',
    title: 'Aucun courtier (No Broker)',
    desc: "Aucune transaction réelle avec de l'argent ou des cryptomonnaies n'est effectuée sur AMSter-Trade.",
  },
  {
    eyebrow: 'Capital Fictif',
    title: 'Fonds 100 % virtuels',
    desc: "Les fonds affichés n'ont aucune valeur monétaire réelle et ne peuvent être ni retirés ni transférés.",
  },
  {
    eyebrow: 'Liberté Utilisateur',
    title: 'Réinitialisation libre',
    desc: 'Vous pouvez réinitialiser vos données ou cesser d’utiliser la plateforme à tout moment.',
  },
] as const

function downloadTermsAsTxt() {
  const lines = [
    "AMSter-Trade – Conditions d'Utilisation",
    'Dernière mise à jour : 4 Juin 2026',
    '============================================================',
    '',
    ...TERMS_ARTICLES.flatMap((a) => [a.title, a.body, '']),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'AMSter-Trade-Conditions-Utilisation.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function TermsPage({
  onBackHome,
  onOpenPrivacy,
}: {
  onBackHome: () => void
  onOpenPrivacy: () => void
}) {
  return (
    <section aria-label="Conditions d'Utilisation AMSter-Trade" className="pb-16 sm:pb-24">
      {/* Solo Hero */}
      <div className="solo-cyclorama rounded-b-[1.5rem] pt-22 pb-12 sm:rounded-b-card sm:pt-34 sm:pb-22">
        <div className="shell flex flex-col items-start gap-4 px-4 sm:gap-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/80 px-4 py-2 text-xs font-semibold text-[#111111] shadow-xs backdrop-blur-md transition-colors hover:border-accent"
            >
              <span aria-hidden="true">←</span> Retour à l&apos;accueil
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#111111]/75 backdrop-blur-md">
              Dernière mise à jour : <strong className="font-semibold text-[#111111]">4 Juin 2026</strong>
            </span>
          </div>

          <Eyebrow live>Contrat Utilisateur Officiel · Intégralité des 8 Articles</Eyebrow>

          <h1 className="max-w-[22ch] text-[1.85rem] font-bold leading-[1.09] tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-[4.1rem]">
            AMSter-Trade – Conditions d&apos;Utilisation
          </h1>

          <p className="max-w-3xl text-sm leading-relaxed text-[#111111]/72 sm:text-lg">
            Retrouvez ci-dessous le texte intégral des 8 articles des Conditions d&apos;Utilisation tels qu&apos;affichés
            dans l&apos;application éducative AMSter-Trade.
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-2.5 sm:mt-2 sm:gap-3">
            <button
              type="button"
              onClick={downloadTermsAsTxt}
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] sm:text-sm"
            >
              <span>Télécharger le contrat (.txt)</span>
              <span aria-hidden="true" className="text-accent">
                ↓
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:border-accent sm:text-sm"
            >
              <span>Voir la Politique de Confidentialité (14 articles)</span>
              <ArrowRightIcon className="text-accent-deep" />
            </button>
          </div>
        </div>
      </div>

      {/* Highlights + Sticky TOC + All 8 Verbatim Articles */}
      <div className="shell px-4 pt-12 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {TERMS_HIGHLIGHTS.map((h) => (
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
              Sommaire rapide des 8 articles ▾
            </summary>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
              {TERMS_ARTICLES.map((art) => (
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
            aria-label="Sommaire des 8 articles"
            className="hidden rounded-card-sm border border-line bg-surface p-6 lg:sticky lg:top-24 lg:col-span-4 lg:block"
          >
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-accent-deep">Les 8 Articles</p>
            <p className="mt-1 text-xs text-muted">Mise à jour : 4 Juin 2026</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {TERMS_ARTICLES.map((art) => (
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

          {/* All 8 Official Verbatim Articles */}
          <div className="flex flex-col gap-4 sm:gap-6 lg:col-span-8">
            {TERMS_ARTICLES.map((art) => (
              <article
                key={art.id}
                id={art.id}
                className="scroll-mt-10 rounded-card-sm border border-line bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:p-9"
              >
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#111111] sm:text-2xl">{art.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/78 sm:mt-3 sm:text-base">{art.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
