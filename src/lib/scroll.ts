import Lenis from 'lenis'
import { prefersReducedMotion } from './spring'

let lenisInstance: Lenis | null = null
const activeLocks = new Set<string>()

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {}
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)

  const lenis = new Lenis({ smoothWheel: true })
  lenisInstance = lenis
  if (activeLocks.size > 0) lenis.stop()

  let rafId = 0
  const raf = (t: number) => {
    lenis.raf(t)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  return () => {
    cancelAnimationFrame(rafId)
    lenis.destroy()
    lenisInstance = null
  }
}

export function initAdaptiveGrid(): () => void {
  if (typeof window === 'undefined') return () => {}
  const apply = () => {
    const FONT_BASE = 16
    const baseWidth = 1920
    const coef = 0.6666
    const w = window.innerWidth
    const widthReduction = ((baseWidth - w) / baseWidth) * 100
    const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100
    if (size > FONT_BASE) {
      document.documentElement.style.fontSize = `${size}px`
    } else {
      document.documentElement.style.removeProperty('font-size')
    }
  }
  apply()
  window.addEventListener('resize', apply)
  return () => window.removeEventListener('resize', apply)
}

function syncDomScrollLock() {
  const htmlStyle = document.documentElement.style
  if (activeLocks.size > 0) {
    lenisInstance?.stop()
    htmlStyle.position = 'relative'
    htmlStyle.overflow = 'hidden'
    htmlStyle.height = '100%'
  } else {
    htmlStyle.removeProperty('position')
    htmlStyle.removeProperty('overflow')
    htmlStyle.removeProperty('height')
    lenisInstance?.start()
  }
}

export function lockScroll(reason: string) {
  activeLocks.add(reason)
  syncDomScrollLock()
}

export function unlockScroll(reason: string) {
  activeLocks.delete(reason)
  syncDomScrollLock()
}

export function scrollToTopImmediate() {
  if (typeof window === 'undefined') return
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true })
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

export function scrollToSection(id: string) {
  if (typeof document === 'undefined') return
  const el = document.getElementById(id)
  if (!el) return

  if (lenisInstance && activeLocks.size === 0 && !prefersReducedMotion()) {
    lenisInstance.scrollTo(el, { offset: -20, duration: 1.05 })
    return
  }

  const top = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 20)
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
