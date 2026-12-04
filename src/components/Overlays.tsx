import { useEffect, useRef, useState } from 'react'
import type { PageRoute } from '../App'
import type { FeatureSlug } from '../data/featureCatalog'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { createSpring } from '../lib/spring'
import { BrandLogoBadge, XIcon } from './Icons'
import { useLiveClock } from './Primitives'

/* ============================================================================
   Full-Screen Navigation Overlay (NavMenu)
   ============================================================================ */
const NAV_OVERLAY_ITEMS: {
  idx: string
  label: string
  route?: PageRoute
  target?: string
}[] = [
  { idx: '01', label: 'Accueil', route: 'home' },
  { idx: '02', label: 'Leadership', route: 'team' },
  { idx: '03', label: 'Abonnement', route: 'pricing' },
  { idx: '04', label: 'Plateforme', target: 'about' },
  { idx: '05', label: "Conditions d'utilisation", route: 'terms' },
  { idx: '06', label: 'Politique de confidentialité', route: 'privacy' },
]

export function NavMenu({
  open,
  onClose,
  onNavigatePage,
  onNavigateSection,
  onOpenFeature,
}: {
  open: boolean
  onClose: () => void
  onNavigatePage: (page: PageRoute) => void
  onNavigateSection: (id: string) => void
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  const [rendered, setRendered] = useState(open)
  const [entered, setEntered] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const clock = useLiveClock()

  useEffect(() => {
    if (open) {
      setRendered(true)
      lockScroll('menu')
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setEntered(true))
      })
      return () => cancelAnimationFrame(raf)
    } else {
      setEntered(false)
      unlockScroll('menu')
    }
  }, [open])

  useEffect(() => {
    if (!rendered) return
    const el = overlayRef.current
    if (!el) return

    const sp = createSpring({ opacity: open ? 0 : 1 }, { tension: 280, friction: 32 }, (v) => {
      el.style.opacity = String(Math.max(0, Math.min(1, v.opacity)))
    })

    if (open) {
      sp.set({ opacity: 1 })
      closeBtnRef.current?.focus({ preventScroll: true })
    } else {
      sp.set({ opacity: 0 }, { onRest: () => setRendered(false) })
    }

    return () => sp.stop()
  }, [open, rendered])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    return () => unlockScroll('menu')
  }, [])

  if (!rendered) return null

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu AMSter-Trade"
      style={{ opacity: 0 }}
      className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink text-white"
    >
      <div className="shell flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
        <div className="inline-flex items-center gap-2.5 text-lg font-semibold">
          <BrandLogoBadge size="md" />
          <span>AMSter-Trade</span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:border-accent hover:text-accent"
        >
          <XIcon className="text-sm" />
          <span>Fermer</span>
        </button>
      </div>

      <nav aria-label="Navigation plein écran" className="shell my-auto px-4 py-4 sm:px-8">
        <ul className="flex flex-col gap-3 sm:gap-4">
          {NAV_OVERLAY_ITEMS.map((item, i) => (
            <li key={item.idx}>
              <button
                type="button"
                onClick={() => {
                  if (item.route) {
                    onClose()
                    onNavigatePage(item.route)
                  } else if (item.target) {
                    onClose()
                    onNavigateSection(item.target)
                  }
                }}
                style={{ transitionDelay: `${i * 45 + 80}ms` }}
                className={`group inline-flex items-baseline gap-3 text-left transition-all duration-500 sm:gap-4 ${
                  entered ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                }`}
              >
                <span className="font-mono text-xs text-accent">{item.idx}</span>
                <span className="text-xl font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-accent sm:text-4xl lg:text-5xl">
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-5 text-xs text-white/55 sm:px-8 sm:py-6">
        <span>Simulateur — {clock.time}</span>
        <button
          type="button"
          onClick={() => {
            onClose()
            onOpenFeature('simulator-overview')
          }}
          className="font-semibold text-accent transition-colors hover:text-white"
        >
          Découvrir toutes les fonctionnalités →
        </button>
      </div>
    </div>
  )
}
