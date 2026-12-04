import { useEffect, useRef } from 'react'
import { LogoMark } from '../components/Icons'
import { Eyebrow, GooglePlayButton } from '../components/Primitives'
import { canHover, createSpring, type SpringInstance } from '../lib/spring'
import { GlassCoinsBackdrop } from '../three/GlassCoinsBackdrop'

const TEAM_MEMBERS = [
  {
    rank: '01',
    initials: 'ER',
    badge: 'Leadership',
    name: 'Ezechiel Ramissou',
    role: 'CEO & Fondateur',
    bio: "Leader visionnaire à la tête d'AMSter-Trade, porté par une mission claire : démocratiser l'apprentissage du trading grâce à la simulation 100 % virtuelle.",
  },
  {
    rank: '02',
    initials: 'SZ',
    badge: 'Présidence',
    name: 'Samakassi Zoumana',
    role: 'Président Exécutif',
    bio: "Assure la présidence exécutive, la gouvernance stratégique et la coordination globale d'AMSter-Trade pour garantir l'excellence de l'organisation.",
  },
  {
    rank: '03',
    initials: 'PN',
    badge: 'Opérations',
    name: 'Prince Nonka',
    role: 'Directeur Général',
    bio: 'Supervise la direction générale et les opérations quotidiennes afin de garantir un service fluide, fiable et irréprochable pour toute notre communauté.',
  },
  {
    rank: '04',
    initials: 'NK',
    badge: 'Exécutif',
    name: "N'Guessan Kouassi",
    role: 'Vice-Président Exécutif',
    bio: "Accompagne la présidence exécutive dans le pilotage stratégique, le développement des programmes éducatifs et la croissance durable d'AMSter-Trade.",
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

function TeamMemberCard({ member }: { member: (typeof TEAM_MEMBERS)[number] }) {
  const ref = useRef<HTMLElement>(null)
  const spRef = useRef<SpringInstance<{ y: number; scale: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ y: 0, scale: 1 }, { tension: 280, friction: 22 }, (v) => {
      if (ref.current) ref.current.style.transform = `translateY(${v.y}px) scale(${v.scale})`
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  return (
    <article
      ref={ref}
      onMouseEnter={() => canHover() && spRef.current?.set({ y: -8, scale: 1.012 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ y: 0, scale: 1 })}
      className="group flex flex-col rounded-[1.75rem] border border-[#dce9f5] bg-white/95 p-2.5 text-[#111111] shadow-[0_14px_40px_rgba(15,23,42,0.07),0_2px_8px_rgba(14,165,233,0.05)] backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/70 hover:shadow-[0_24px_56px_rgba(14,165,233,0.16)] will-change-transform"
    >
      {/* Top White & Ice-Blue Architectural Monogram Stage */}
      <div className="relative grid h-52 place-items-center overflow-hidden rounded-[1.3rem] border border-[#e3effa] bg-linear-to-b from-[#f0f8ff] via-[#f8fcff] to-white sm:h-56">
        {/* Subtle Architectural Grid + Soft Sky Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(14,165,233,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.055)_1px,transparent_1px)] bg-[size:22px_22px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-12 size-40 rounded-full bg-accent/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 size-36 rounded-full bg-accent-soft/45 blur-2xl"
        />

        {/* Top-left index chip */}
        <span className="absolute top-3.5 left-3.5 z-10 rounded-full border border-white bg-white/90 px-2.5 py-1 font-mono text-[11px] font-bold text-accent-deep shadow-2xs">
          {member.rank}
        </span>

        {/* Top-right sleek dark badge */}
        <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-xs">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {member.badge}
        </span>

        {/* Center Sculpted White Medallion with Bold Monogram */}
        <div className="relative z-10 grid size-30 place-items-center rounded-full border border-white bg-white/85 shadow-[0_14px_34px_rgba(14,165,233,0.14),0_0_0_6px_rgba(56,189,248,0.08)] backdrop-blur-md transition-transform duration-500 group-hover:scale-105 sm:size-32">
          <span
            aria-hidden="true"
            className="select-none bg-linear-to-br from-[#0a0a0a] via-[#0f172a] to-[#0284c7] bg-clip-text text-[2.85rem] font-extrabold leading-none tracking-[-0.04em] text-transparent sm:text-[3.15rem]"
          >
            {member.initials}
          </span>
        </div>
      </div>

      {/* Bottom Crisp White Info Block */}
      <div className="flex flex-1 flex-col justify-between px-4 pt-5 pb-4 sm:px-5 sm:pb-5">
        <div>
          <h3 className="text-xl font-bold tracking-[-0.02em] text-[#0a0a0a]">{member.name}</h3>
          <div className="mt-1.5 flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-linear-to-r from-accent-deep to-accent transition-all duration-300 group-hover:w-10" />
            <p className="text-xs font-bold uppercase tracking-[0.04em] text-[#0284c7]">{member.role}</p>
          </div>
          <p className="mt-3.5 text-sm leading-relaxed text-[#111111]/68">{member.bio}</p>
        </div>

        {/* Subtle Signature Footer inside White Card */}
        <div className="mt-5 flex items-center justify-between border-t border-[#edf3f9] pt-3.5 text-[11px] font-medium text-[#111111]/45">
          <span>Direction AMSter-Trade</span>
          <span className="inline-flex items-center gap-1 text-accent-deep">
            <LogoMark className="text-sm text-[#0a0a0a]" />
          </span>
        </div>
      </div>
    </article>
  )
}

export function TeamPage({ onBackHome }: { onBackHome: () => void }) {
  return (
    <section aria-label="Équipe AMSter-Trade" className="relative overflow-x-clip bg-white pb-16 sm:pb-24">
      {/* Solo Hero — Identical to Politique de Confidentialité (.solo-cyclorama) */}
      <div className="solo-cyclorama relative z-10 rounded-b-[1.5rem] pt-22 pb-12 sm:rounded-b-card sm:pt-34 sm:pb-22">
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

      {/* Lower Body with Open-Air 3D Glass Coins Flowing Seamlessly Behind the Cards */}
      <div className="relative">
        <div className="sticky top-0 z-0 -mb-[85svh] h-[85svh] w-full">
          <GlassCoinsBackdrop />
        </div>

        <div className="shell relative z-10 px-4 pt-14 sm:px-8 sm:pt-20">
          <div className="mb-8 flex flex-col items-start gap-3 sm:mb-12">
            <Eyebrow bordered>Direction &amp; Leadership</Eyebrow>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-5xl">
              Notre Équipe Dirigeante
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <TeamMemberCard key={member.initials} member={member} />
            ))}
          </div>

          {/* Mission Banner */}
          <div className="mt-10 grid grid-cols-1 gap-8 rounded-[1.5rem] border border-line bg-surface/92 p-6 backdrop-blur-sm sm:mt-14 sm:gap-10 sm:rounded-card sm:p-12 lg:grid-cols-12 lg:items-center">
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
                <div key={pt.title} className="rounded-card-sm border border-line bg-white/95 p-5">
                  <h3 className="text-base font-semibold text-[#111111]">{pt.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
