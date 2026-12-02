import { useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { createSpring, prefersReducedMotion } from '../lib/spring'
import { BrandLogoBadge } from './Icons'

const FILL_MS = 1300
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function PageLoader({ onReady }: { onReady: () => void }) {
  const [mounted, setMounted] = useState(true)
  const panelRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  useEffect(() => {
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      unlockScroll('loader')
      setMounted(false)
      onReadyRef.current()
    }

    if (prefersReducedMotion()) {
      finish()
      return
    }

    lockScroll('loader')
    const startTime = performance.now()
    let rafId = 0
    let stopContent: (() => void) | null = null
    let stopPanel: (() => void) | null = null

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / FILL_MS)
      const pct = Math.round(easeInOutCubic(t) * 100)
      if (fillRef.current) fillRef.current.style.width = `${pct}%`
      if (countRef.current) countRef.current.textContent = String(pct).padStart(3, '0')

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        const contentSp = createSpring({ opacity: 1, y: 0 }, { tension: 260, friction: 26 }, (v) => {
          const op = String(Math.max(0, v.opacity))
          const tr = `translateY(${v.y}px)`
          if (centerRef.current) {
            centerRef.current.style.opacity = op
            centerRef.current.style.transform = tr
          }
          if (progressRef.current) {
            progressRef.current.style.opacity = op
            progressRef.current.style.transform = tr
          }
        })
        stopContent = () => contentSp.stop()
        contentSp.set({ opacity: 0, y: -12 })

        const panelSp = createSpring({ yPct: 0 }, { tension: 220, friction: 30 }, (v) => {
          if (panelRef.current) panelRef.current.style.transform = `translateY(${v.yPct}%)`
        })
        stopPanel = () => panelSp.stop()
        panelSp.set({ yPct: -100 }, { onRest: finish })
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      stopContent?.()
      stopPanel?.()
      unlockScroll('loader')
    }
  }, [])

  if (!mounted) return null

  return (
    <div
      ref={panelRef}
      aria-label="Chargement du simulateur AMSter-Trade"
      className="fixed inset-0 z-50 flex flex-col justify-between rounded-b-card bg-ink px-6 py-10 text-white will-change-transform sm:px-10"
    >
      <div aria-hidden="true" />

      <div ref={centerRef} className="mx-auto flex max-w-md flex-col items-center gap-3 text-center will-change-[transform,opacity]">
        <div className="inline-flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          <BrandLogoBadge size="lg" />
          <span>AMSter-Trade</span>
        </div>
        <p className="text-sm text-white/55">
          Simulateur de trading éducatif 100 % virtuel — zéro risque financier.
        </p>
      </div>

      <div ref={progressRef} className="shell mx-auto w-full max-w-md will-change-[transform,opacity]">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
          <div ref={fillRef} style={{ width: '0%' }} className="h-full bg-accent" />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.06em] text-white/50">
          <span>Initialisation du simulateur</span>
          <span ref={countRef} className="font-semibold tabular-nums text-white">
            000
          </span>
        </div>
      </div>
    </div>
  )
}
