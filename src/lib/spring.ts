export interface SpringConfig {
  tension?: number
  friction?: number
}

export interface SpringSetOptions extends SpringConfig {
  immediate?: boolean
  onRest?: () => void
}

export interface SpringInstance<T extends Record<string, number>> {
  val: T
  set: (nextTargets: Partial<T>, opts?: SpringSetOptions) => void
  stop: () => void
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const canHover = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !prefersReducedMotion()

interface InternalSpring {
  keys: string[]
  val: Record<string, number>
  to: Record<string, number>
  vel: Record<string, number>
  tension: number
  friction: number
  onUpdate: (v: Record<string, number>) => void
  onRest: (() => void) | null
}

const activeSprings = new Set<InternalSpring>()
let springRafId = 0
let lastSpringTime = 0

function stepSprings(now: number) {
  const rawDt = lastSpringTime ? Math.min((now - lastSpringTime) / 1000, 0.064) : 1 / 60
  lastSpringTime = now

  for (const s of activeSprings) {
    let rem = rawDt
    while (rem > 0) {
      const dt = Math.min(rem, 1 / 120)
      rem -= dt
      for (const key of s.keys) {
        const target = s.to[key]
        const x = s.val[key]
        const v = s.vel[key]
        const accel = s.tension * (target - x) - s.friction * v
        const nextV = v + accel * dt
        s.vel[key] = nextV
        s.val[key] = x + nextV * dt
      }
    }

    let settled = true
    for (const key of s.keys) {
      if (Math.abs(s.to[key] - s.val[key]) >= 0.001 || Math.abs(s.vel[key]) >= 0.001) {
        settled = false
        break
      }
    }

    if (settled) {
      for (const key of s.keys) {
        s.val[key] = s.to[key]
        s.vel[key] = 0
      }
      s.onUpdate(s.val)
      activeSprings.delete(s)
      if (s.onRest) {
        const cb = s.onRest
        s.onRest = null
        cb()
      }
    } else {
      s.onUpdate(s.val)
    }
  }

  if (activeSprings.size > 0) {
    springRafId = requestAnimationFrame(stepSprings)
  } else {
    springRafId = 0
    lastSpringTime = 0
  }
}

export function createSpring<T extends Record<string, number>>(
  initial: T,
  config: SpringConfig,
  onUpdate: (val: T) => void,
): SpringInstance<T> {
  const keys = Object.keys(initial)
  const val: Record<string, number> = { ...initial }
  const to: Record<string, number> = { ...initial }
  const vel: Record<string, number> = {}
  for (const k of keys) vel[k] = 0

  const internal: InternalSpring = {
    keys,
    val,
    to,
    vel,
    tension: config.tension ?? 210,
    friction: config.friction ?? 26,
    onUpdate: (v) => onUpdate(v as T),
    onRest: null,
  }

  onUpdate(val as T)

  return {
    val: val as T,
    set(nextTargets, opts = {}) {
      if (opts.tension != null) internal.tension = opts.tension
      if (opts.friction != null) internal.friction = opts.friction
      internal.onRest = opts.onRest ?? null

      for (const k of Object.keys(nextTargets)) {
        const nextVal = nextTargets[k as keyof T]
        if (typeof nextVal === 'number') internal.to[k] = nextVal
      }

      if (prefersReducedMotion() || opts.immediate) {
        for (const k of keys) {
          internal.val[k] = internal.to[k]
          internal.vel[k] = 0
        }
        activeSprings.delete(internal)
        internal.onUpdate(internal.val)
        if (internal.onRest) {
          const cb = internal.onRest
          internal.onRest = null
          cb()
        }
        return
      }

      activeSprings.add(internal)
      if (!springRafId) {
        lastSpringTime = 0
        springRafId = requestAnimationFrame(stepSprings)
      }
    },
    stop() {
      activeSprings.delete(internal)
    },
  }
}
