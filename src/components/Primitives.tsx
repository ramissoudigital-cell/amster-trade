import {
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { GOOGLE_PLAY_URL } from '../lib/constants'
import { canHover, createSpring, type SpringInstance } from '../lib/spring'
import { ArrowRightIcon, ArrowUpRightIcon, GooglePlayIcon } from './Icons'

/* ============================================================================
   Live Simulator Clock Hook
   ============================================================================ */
const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
]

export function useLiveClock() {
  const [clock, setClock] = useState({ time: '09:41:00', date: '1 Décembre, 2026' })

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const hh = String(now.getHours()).padStart(2, '0')
      const mm = String(now.getMinutes()).padStart(2, '0')
      const ss = String(now.getSeconds()).padStart(2, '0')
      setClock({
        time: `${hh}:${mm}:${ss}`,
        date: `${now.getDate()} ${MONTHS_FR[now.getMonth()]}, ${now.getFullYear()}`,
      })
    }
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [])

  return clock
}

/* ============================================================================
   Eyebrow
   ============================================================================ */
export function Eyebrow({
  children,
  tone = 'dark',
  live = false,
  bordered = false,
  className = '',
}: {
  children: ReactNode
  tone?: 'dark' | 'light'
  live?: boolean
  bordered?: boolean
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-medium sm:text-sm ${
        tone === 'light' ? 'text-white/75' : 'text-[#111111]/70'
      } ${bordered ? 'border border-[#dbe9f6] bg-[#f5faff] rounded-full py-1.5 px-3.5 sm:px-4' : ''} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full bg-accent shrink-0 ${
          live ? 'shadow-[0_0_0_3px_rgba(56,189,248,0.25)]' : ''
        }`}
      />
      {children}
    </span>
  )
}

/* ============================================================================
   PillButton (Spring hover scale + arrow shift)
   ============================================================================ */
export function PillButton({
  children,
  variant = 'dark',
  withArrow = false,
  arrow = 'right',
  footerGlow = false,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'dark' | 'light' | 'outline' | 'heroOutline'
  withArrow?: boolean
  arrow?: 'right' | 'up-right'
  footerGlow?: boolean
}) {
  const scaleRef = useRef<HTMLSpanElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)
  const springRef = useRef<SpringInstance<{ scale: number; ax: number; ay: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring(
      { scale: 1, ax: 0, ay: 0 },
      { tension: 320, friction: 18 },
      (v) => {
        if (scaleRef.current) scaleRef.current.style.transform = `scale(${v.scale})`
        if (iconRef.current) iconRef.current.style.transform = `translate(${v.ax}px, ${v.ay}px)`
      },
    )
    springRef.current = sp
    return () => sp.stop()
  }, [])

  const shiftX = withArrow ? (arrow === 'up-right' ? 2 : 3) : 0
  const shiftY = withArrow && arrow === 'up-right' ? -2 : 0

  const variantClasses = footerGlow
    ? 'bg-[#080f1e]/85 text-white border border-accent/40 shadow-[0_10px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-accent hover:bg-[#0c182e]/95 hover:shadow-[0_14px_36px_rgba(56,189,248,0.22)]'
    : variant === 'dark'
      ? 'bg-ink text-white'
      : variant === 'light'
        ? 'bg-[#e8f5ff] text-ink'
        : variant === 'heroOutline'
          ? 'border border-white/85 bg-white/82 backdrop-blur-md text-[#111111]'
          : 'border border-[#dbe8f4] bg-white/65 backdrop-blur-md text-[#111111]'

  const badgeClasses = footerGlow
    ? 'bg-accent text-obsidian'
    : variant === 'dark'
      ? 'bg-accent text-ink'
      : 'bg-ink text-accent'

  return (
    <button
      type="button"
      onMouseEnter={() => canHover() && springRef.current?.set({ scale: 1.04, ax: shiftX, ay: shiftY })}
      onMouseLeave={() => canHover() && springRef.current?.set({ scale: 1, ax: 0, ay: 0 })}
      className={`inline-block rounded-full ${className}`}
      {...rest}
    >
      <span
        ref={scaleRef}
        className={`inline-flex items-center gap-3 rounded-full text-sm font-medium transition-colors duration-200 will-change-transform ${
          withArrow ? 'py-1.5 pl-6 pr-1.5' : 'py-3.5 px-7'
        } ${variantClasses}`}
      >
        <span>{children}</span>
        {withArrow && (
          <span aria-hidden="true" className={`size-9 grid place-items-center rounded-full text-base shrink-0 ${badgeClasses}`}>
            <span ref={iconRef} className="inline-flex will-change-transform">
              {arrow === 'up-right' ? <ArrowUpRightIcon /> : <ArrowRightIcon />}
            </span>
          </span>
        )}
      </span>
    </button>
  )
}

/* ============================================================================
   GooglePlayButton (Opens Google Play Store directly)
   ============================================================================ */
export function GooglePlayButton({
  eyebrow = 'Disponible sur',
  size = 'md',
  href = GOOGLE_PLAY_URL,
  className = '',
}: {
  eyebrow?: string
  size?: 'md' | 'lg'
  href?: string
  className?: string
}) {
  const btnRef = useRef<HTMLAnchorElement>(null)
  const springRef = useRef<SpringInstance<{ scale: number }> | null>(null)

  useEffect(() => {
    const sp = createSpring({ scale: 1 }, { tension: 320, friction: 18 }, (v) => {
      if (btnRef.current) btnRef.current.style.transform = `scale(${v.scale})`
    })
    springRef.current = sp
    return () => sp.stop()
  }, [])

  const isLg = size === 'lg'

  return (
    <a
      ref={btnRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => canHover() && springRef.current?.set({ scale: 1.04 })}
      onMouseLeave={() => canHover() && springRef.current?.set({ scale: 1 })}
      aria-label={`${eyebrow} Google Play`}
      className={`inline-flex items-center gap-3.5 rounded-[0.95rem] border border-accent/35 ${
        isLg
          ? 'bg-[#080f1e]/85 px-5.5 py-2.75 shadow-[0_10px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md hover:border-accent hover:bg-[#0c182e]/95 hover:shadow-[0_14px_36px_rgba(56,189,248,0.22)]'
          : 'bg-ink px-5.5 py-2.25 shadow-[0_10px_26px_rgba(10,10,10,0.22)] hover:border-accent hover:shadow-[0_14px_32px_rgba(14,165,233,0.24)]'
      } text-white transition-[border-color,box-shadow,background-color] duration-200 will-change-transform ${className}`}
    >
      <GooglePlayIcon className={isLg ? 'size-6.5 shrink-0' : 'size-6 shrink-0'} />
      <span className="flex flex-col items-start leading-[1.15]">
        <span className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-white/68">{eyebrow}</span>
        <span className={`${isLg ? 'text-[1.05rem]' : 'text-[0.98rem]'} font-semibold tracking-[-0.01em] text-white`}>
          Google Play
        </span>
      </span>
    </a>
  )
}

/* ============================================================================
   TagChip & AnimatedLink
   ============================================================================ */
export function TagChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/25 px-3 py-1.5 text-xs leading-[1.2] text-white sm:px-4 sm:py-2 sm:text-sm">
      {children}
    </span>
  )
}

export function AnimatedLink({
  children,
  legal = false,
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { legal?: boolean }) {
  const innerRef = useRef<HTMLSpanElement>(null)
  const springRef = useRef<SpringInstance<{ x: number; opacity: number }> | null>(null)
  const initOp = legal ? 0.7 : 0.65
  const shiftX = legal ? 3 : 4

  useEffect(() => {
    const sp = createSpring({ x: 0, opacity: initOp }, { tension: 320, friction: 22 }, (v) => {
      if (!innerRef.current) return
      innerRef.current.style.transform = `translateX(${v.x}px)`
      innerRef.current.style.opacity = String(v.opacity)
    })
    springRef.current = sp
    return () => sp.stop()
  }, [initOp])

  return (
    <a
      onMouseEnter={() => canHover() && springRef.current?.set({ x: shiftX, opacity: 1 })}
      onMouseLeave={() => canHover() && springRef.current?.set({ x: 0, opacity: initOp })}
      className={`inline-flex items-center ${className}`}
      {...rest}
    >
      <span ref={innerRef} className={`inline-block will-change-[transform,opacity] ${legal ? 'text-white/65' : ''}`}>
        {children}
      </span>
    </a>
  )
}

/* ============================================================================
   Reveal (Spring Entrance gated on introReady + IntersectionObserver)
   ============================================================================ */
export function Reveal({
  children,
  ready = true,
  scrollTrigger = true,
  y = 16,
  scale = 1,
  toOpacity = 1,
  tension = 210,
  friction = 26,
  delay = 0,
  className = '',
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  ready?: boolean
  scrollTrigger?: boolean
  y?: number
  scale?: number
  toOpacity?: number
  tension?: number
  friction?: number
  delay?: number
}) {
  const elRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(!scrollTrigger)
  const playedRef = useRef(false)

  useEffect(() => {
    if (!scrollTrigger) return
    const el = elRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [scrollTrigger])

  useEffect(() => {
    const el = elRef.current
    if (!el || playedRef.current) return

    const sp = createSpring({ opacity: 0, y, scale }, { tension, friction }, (v) => {
      el.style.opacity = String(Math.max(0, v.opacity))
      if (scale !== 1) {
        el.style.transform = `translateY(${v.y}px) scale(${v.scale})`
      } else if (y !== 0) {
        el.style.transform = `translateY(${v.y}px)`
      } else {
        el.style.transform = 'none'
      }
    })

    if (!ready || !inView) {
      return () => sp.stop()
    }

    playedRef.current = true
    const timer = window.setTimeout(() => {
      sp.set({ opacity: toOpacity, y: 0, scale: 1 })
    }, delay)

    return () => {
      window.clearTimeout(timer)
      sp.stop()
    }
  }, [ready, inView, y, scale, toOpacity, tension, friction, delay])

  return (
    <div ref={elRef} style={{ opacity: 0 }} className={`will-change-[transform,opacity] ${className}`} {...rest}>
      {children}
    </div>
  )
}

/* ============================================================================
   LineReveal & WordReveal
   ============================================================================ */
export function LineReveal({
  lines,
  text,
  as = 'h2',
  ready = true,
  scrollTrigger = true,
  delay = 0,
  stagger = 100,
  className = '',
}: {
  lines?: string[]
  text: string
  as?: 'h1' | 'h2'
  ready?: boolean
  scrollTrigger?: boolean
  delay?: number
  stagger?: number
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [inView, setInView] = useState(!scrollTrigger)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!scrollTrigger) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [scrollTrigger])

  useEffect(() => {
    if (ready && inView && !revealed) {
      const id = requestAnimationFrame(() => setRevealed(true))
      return () => cancelAnimationFrame(id)
    }
  }, [ready, inView, revealed])

  const Tag = as
  const displayLines = lines ?? [text]

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {displayLines.map((line, i) => (
        <span key={i} className="line-mask" aria-hidden="true">
          <span
            className={`line-inner ${revealed ? 'is-revealed' : ''}`}
            style={{ transitionDelay: `${delay + i * stagger}ms` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export function WordReveal({
  lead,
  muted,
  ready = true,
  className = '',
}: {
  lead: string
  muted: string
  ready?: boolean
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [inView, setInView] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (ready && inView && !revealed) {
      const id = requestAnimationFrame(() => setRevealed(true))
      return () => cancelAnimationFrame(id)
    }
  }, [ready, inView, revealed])

  const leadWords = lead.trim().split(/\s+/)
  const mutedWords = muted.trim().split(/\s+/)

  return (
    <h2 ref={ref} aria-label={`${lead.trim()} ${muted.trim()}`} className={className}>
      <span aria-hidden="true">
        {leadWords.map((w, i) => (
          <span key={`l-${i}`}>
            <span
              className={`word-item ${revealed ? 'is-revealed' : ''}`}
              style={{ transitionDelay: `${i * 35}ms` }}
            >
              {w}
            </span>{' '}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="text-muted">
        {mutedWords.map((w, i) => {
          const idx = leadWords.length + i
          return (
            <span key={`m-${i}`}>
              <span
                className={`word-item ${revealed ? 'is-revealed' : ''}`}
                style={{ transitionDelay: `${idx * 35}ms` }}
              >
                {w}
              </span>
              {i < mutedWords.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </span>
    </h2>
  )
}
