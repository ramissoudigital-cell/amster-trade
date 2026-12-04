import { Eyebrow, GooglePlayButton } from '../components/Primitives'
import { ReflectiveCard } from '../components/ReflectiveCard'

const TEAM_MEMBERS = [
  {
    badge: 'Fondateur',
    status: 'Direction',
    name: 'Ezechiel Ramissou',
    role: 'CEO & Fondateur',
    idLabel: 'AMSter-Trade ID',
    idValue: '0001 • ER • CEO',
  },
  {
    badge: 'Présidence',
    status: 'Direction',
    name: 'Samakassi Zoumana',
    role: 'Président Exécutif',
    idLabel: 'AMSter-Trade ID',
    idValue: '0002 • SZ • EXEC',
  },
  {
    badge: 'Opérations',
    status: 'Direction',
    name: 'Prince Nonka',
    role: 'Directeur Général',
    idLabel: 'AMSter-Trade ID',
    idValue: '0003 • PN • DG',
  },
  {
    badge: 'Exécutif',
    status: 'Direction',
    name: "N'Guessan Kouassi",
    role: 'Vice-Président Exécutif',
    idLabel: 'AMSter-Trade ID',
    idValue: '0004 • NK • VPE',
  },
] as const

const MISSION_POINTS = [
  {
    title: 'Capital démo rechargeable de 10 000 $',
    desc: 'Entraînez vos stratégies Long/Short (0x–100x) sur Crypto, Forex, Actions et Matières premières avec recharge instantanée et export CSV/JSON.',
  },
  {
    title: 'Compagnon 3D « Jardel » & Guides 60 FPS',
    desc: 'Un assistant vocal 3D omniscient, 10 outils quantitatifs IA et des tutoriels gestuels interactifs pour comprendre chaque décision.',
  },
  {
    title: 'Sécurité Cloud, PIN & 100 % Virtuel',
    desc: 'Synchronisation temps réel, verrouillage PIN & biométrique, aucun courtier partenaire et aucune donnée bancaire requise.',
  },
] as const

export function TeamPage({ onBackHome }: { onBackHome: () => void }) {
  return (
    <section aria-label="Équipe AMSter-Trade" className="bg-white pb-16 sm:pb-24">
      {/* Solo Hero — Identical to Politique de Confidentialité (.solo-cyclorama) */}
      <div className="solo-cyclorama rounded-b-[1.5rem] pt-22 pb-12 sm:rounded-b-card sm:pt-34 sm:pb-22">
        <div className="shell flex flex-col items-start gap-4 px-4 sm:gap-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/80 px-4 py-2 text-xs font-semibold text-[#111111] shadow-xs backdrop-blur-md transition-colors hover:border-accent"
          >
            <span aria-hidden="true">←</span> Retour à l&apos;accueil
          </button>

          <Eyebrow live>L&apos;Équipe AMSter-Trade · Direction &amp; Gouvernance</Eyebrow>

          <h1 className="max-w-[20ch] text-[1.95rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-[4.1rem]">
            Les dirigeants derrière le simulateur AMSter-Trade.
          </h1>

          <p className="max-w-3xl text-sm leading-relaxed text-[#111111]/72 sm:text-lg">
            Découvrez l&apos;équipe dirigeante qui pilote la vision, les opérations et l&apos;excellence pédagogique
            d&apos;AMSter-Trade : permettre à chacun de maîtriser les marchés financiers dans un environnement 100 %
            virtuel, clair et sans aucun risque financier.
          </p>

          <div className="mt-1 flex flex-wrap gap-2 sm:mt-2 sm:gap-2.5">
            {['Simulateur 100 % Virtuel', 'Zéro Courtier · Zéro Dépôt', 'Application Android & Web'].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#111111] sm:px-4 sm:py-2"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-deep" />
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Open White Background + 4 ReflectiveCard (#C8DFFC) Leaders */}
      <div className="shell px-4 pt-14 sm:px-8 sm:pt-20">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-12">
          <Eyebrow bordered>Direction &amp; Leadership</Eyebrow>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-5xl">
            Notre Équipe Dirigeante
          </h2>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <ReflectiveCard
              key={member.idValue}
              name={member.name}
              role={member.role}
              badge={member.badge}
              status={member.status}
              statusColor="#0284c7"
              idLabel={member.idLabel}
              idValue={member.idValue}
              webcam={false}
              theme="light"
              tint="#C8DFFC"
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              shine={1}
              glare={0.5}
              grayscale={1}
              warp={0.6}
              warpScale={1}
              bevel={3}
              tiltStrength={12}
              radius={24}
              width="100%"
              height={460}
              enableTilt
              intro
            />
          ))}
        </div>

        {/* Mission Banner */}
        <div className="mt-10 grid grid-cols-1 gap-8 rounded-[1.5rem] border border-line bg-surface p-6 sm:mt-14 sm:gap-10 sm:rounded-card sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow>Notre philosophie</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#111111] sm:text-4xl">
              Apprendre sérieusement, sans jamais exposer son épargne.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Trop de débutants découvrent les marchés en risquant leur propre argent. AMSter-Trade inverse cette
              logique grâce à un simulateur fidèle aux conditions réelles mais 100 % virtuel.
            </p>
            <div className="mt-7">
              <GooglePlayButton eyebrow="Télécharger sur" />
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {MISSION_POINTS.map((pt) => (
              <div key={pt.title} className="rounded-card-sm border border-line bg-white p-5">
                <h3 className="text-base font-semibold text-[#111111]">{pt.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
