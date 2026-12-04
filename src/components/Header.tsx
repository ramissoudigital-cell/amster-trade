import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { PageRoute } from '../App'
import { canHover, createSpring, type SpringInstance } from '../lib/spring'
import { BrandLogoBadge, GridIcon } from './Icons'
import { Reveal, useLiveClock } from './Primitives'

function NavHoverButton({
  children,
  active = false,
  dark = false,
  onClick,
}: {
  children: ReactNode
  active?: boolean
  dark?: boolean
  onClick: () => void
}) {
  const labelRef = useRef<HTMLSpanElement>(null)
  const spRef = useRef<SpringInstance<{ y: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ y: 0 }, { tension: 350, friction: 20 }, (v) => {
      if (labelRef.current) labelRef.current.style.transform = `translateY(${v.y}px)`
    })
    spRef.current = sp
    return () => sp.stop()
  }, [])

  const toneClass = dark
    ? active
      ? 'font-semibold text-accent'
      : 'font-medium text-white/80 hover:text-white'
    : active
      ? 'font-semibold text-[#0284c7]'
      : 'font-medium text-[#111111]/80 hover:text-[#111111]'

  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      onMouseEnter={() => canHover() && spRef.current?.set({ y: -2 })}
      onMouseLeave={() => canHover() && spRef.current?.set({ y: 0 })}
      className={`whitespace-nowrap py-1.5 text-[0.78rem] transition-colors xl:text-[0.84rem] ${toneClass}`}
    >
      <span ref={labelRef} className="inline-flex items-center gap-1 will-change-transform">
        {children}
      </span>
    </button>
  )
}

export function Header({
  ready,
  activePage,
  onNavigatePage,
  onNavigateSection,
  onOpenMenu,
}: {
  ready: boolean
  activePage: PageRoute
  onNavigatePage: (page: PageRoute) => void
  onNavigateSection: (id: string) => void
  onOpenMenu: () => void
}) {
  const clock = useLiveClock()
  const [scrolled, setScrolled] = useState(false)
  const brandRef = useRef<HTMLSpanElement>(null)
  const menuRef = useRef<HTMLSpanElement>(null)
  const brandSpring = useRef<SpringInstance<{ scale: number }> | null>(null)
  const menuSpring = useRef<SpringInstance<{ scale: number }> | null>(null)
  const isDark = activePage === 'pricing'

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18
      setScrolled((prev) => (prev !== next ? next : prev))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const bSp = createSpring({ scale: 1 }, { tension: 350, friction: 20 }, (v) => {
      if (brandRef.current) brandRef.current.style.transform = `scale(${v.scale})`
    })
    const mSp = createSpring({ scale: 1 }, { tension: 350, friction: 20 }, (v) => {
      if (menuRef.current) menuRef.current.style.transform = `scale(${v.scale})`
    })
    brandSpring.current = bSp
    menuSpring.current = mSp
    return () => {
      bSp.stop()
      mSp.stop()
    }
  }, [])

  const barSurfaceClass = scrolled
    ? isDark
      ? 'border-b border-white/12 bg-[#030712]/86 shadow-[0_10px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl'
      : 'border-b border-[#dce8f4]/85 bg-white/88 shadow-[0_8px_28px_rgba(15,23,42,0.07)] backdrop-blur-xl'
    : 'border-b border-transparent bg-transparent'

  const barPadClass = scrolled ? 'py-2.5 sm:py-3.5' : 'py-3.5 sm:py-6'

  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-[background-color,border-color,box-shadow] duration-300 ${barSurfaceClass}`}>
      <Reveal ready={ready} scrollTrigger={false} y={-14} delay={150}>
        <div className={`shell flex items-center justify-between gap-3 px-4 transition-[padding] duration-300 sm:gap-4 sm:px-8 ${barPadClass}`}>
          {/* Left: Brand */}
          <button
            type="button"
            aria-label="AMSter-Trade Accueil"
            onClick={() => onNavigatePage('home')}
            onMouseEnter={() => canHover() && brandSpring.current?.set({ scale: 1.03 })}
            onMouseLeave={() => canHover() && brandSpring.current?.set({ scale: 1 })}
            className={`shrink-0 transition-colors ${isDark ? 'text-white' : 'text-[#111111]'}`}
          >
            <span
              ref={brandRef}
              className="inline-flex items-center gap-2 text-base font-semibold tracking-[-0.02em] will-change-transform sm:gap-2.5 sm:text-lg"
            >
              <BrandLogoBadge size="md" />
              <span>AMSter-Trade</span>
            </span>
          </button>

          {/* Center Navigation */}
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-3.5 xl:gap-5">
              <li>
                <NavHoverButton dark={isDark} active={activePage === 'home'} onClick={() => onNavigatePage('home')}>
                  Accueil
                </NavHoverButton>
              </li>
              <li>
                <NavHoverButton dark={isDark} active={activePage === 'team'} onClick={() => onNavigatePage('team')}>
                  Leadership
                </NavHoverButton>
              </li>
              <li>
                <NavHoverButton
                  dark={isDark}
                  active={activePage === 'pricing'}
                  onClick={() => onNavigatePage('pricing')}
                >
                  Abonnement
                </NavHoverButton>
              </li>
              <li>
                <NavHoverButton dark={isDark} onClick={() => onNavigateSection('about')}>
                  Plateforme
                </NavHoverButton>
              </li>
              <li>
                <NavHoverButton
                  dark={isDark}
                  active={activePage === 'terms'}
                  onClick={() => onNavigatePage('terms')}
                >
                  Conditions d&apos;utilisation
                </NavHoverButton>
              </li>
              <li>
                <NavHoverButton
                  dark={isDark}
                  active={activePage === 'privacy'}
                  onClick={() => onNavigatePage('privacy')}
                >
                  Politique de confidentialité
                </NavHoverButton>
              </li>
            </ul>
          </nav>

          {/* Right: Live Simulator Clock + Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div
              aria-label="Heure du simulateur"
              className={`hidden items-center gap-3 rounded-control px-3.5 py-2 text-xs backdrop-blur-sm md:inline-flex ${
                isDark
                  ? 'border border-white/20 bg-white/10 text-white/80'
                  : 'border border-[#dce8f4] bg-white/80 text-[#111111]/70'
              }`}
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(56,189,248,0.25)]"
              />
              <span className={isDark ? 'text-white/55' : 'text-[#111111]/45'}>Simulateur</span>
              <span className={`min-w-[3.25rem] font-medium tabular-nums ${isDark ? 'text-white' : 'text-[#111111]'}`}>
                {clock.time}
              </span>
              <span aria-hidden="true" className={`${isDark ? 'text-white/30' : 'text-[#111111]/30'} lg:hidden 2xl:inline`}>
                •
              </span>
              <span className={`font-medium ${isDark ? 'text-white' : 'text-[#111111]'} lg:hidden 2xl:inline`}>
                {clock.date}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenMenu}
              onMouseEnter={() => canHover() && menuSpring.current?.set({ scale: 1.04 })}
              onMouseLeave={() => canHover() && menuSpring.current?.set({ scale: 1 })}
              aria-label="Ouvrir le menu"
              aria-haspopup="dialog"
              className={`rounded-control backdrop-blur-sm transition-colors ${
                isDark
                  ? 'border border-white/20 bg-white/10 text-white hover:bg-white/18'
                  : 'border border-[#dce8f4] bg-white/85 text-[#111111] hover:border-accent hover:bg-white'
              }`}
            >
              <span
                ref={menuRef}
                className="inline-flex min-h-9.5 items-center gap-2 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.05em] will-change-transform sm:px-4"
              >
                <GridIcon className="text-sm" />
                <span>Menu</span>
              </span>
            </button>
          </div>
        </div>
      </Reveal>
    </header>
  )
}
