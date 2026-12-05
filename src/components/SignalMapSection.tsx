import { useEffect, useMemo, useRef, type PointerEvent } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { prefersReducedMotion } from '../lib/spring'
import { Eyebrow, LineReveal, PillButton, Reveal } from './Primitives'

type LonLat = readonly [number, number]

/**
 * Coastline polygons [lon, lat] for Miller-projected dotted world map (purely graphical, zero labels)
 */
const WORLD_POLYGONS: readonly (readonly LonLat[])[] = [
  // North America
  [
    [-168, 66], [-162, 71], [-140, 70], [-125, 70], [-110, 73], [-95, 72], [-82, 70],
    [-78, 63], [-64, 60], [-55, 52], [-60, 46], [-67, 45], [-70, 42], [-75, 38],
    [-76, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 29], [-97, 26], [-97, 20],
    [-92, 18], [-88, 21], [-87, 18], [-83, 14], [-84, 10], [-79, 9], [-82, 8],
    [-86, 11], [-92, 15], [-98, 16], [-105, 20], [-110, 24], [-114, 31], [-117, 32],
    [-122, 37], [-124, 42], [-124, 48], [-130, 54], [-138, 59], [-148, 61], [-158, 57], [-165, 61],
  ],
  // Greenland
  [
    [-72, 77], [-55, 82], [-22, 82], [-18, 74], [-24, 69], [-38, 65], [-44, 60], [-51, 64], [-54, 70], [-60, 75],
  ],
  // Caribbean
  [
    [-85, 22], [-79, 23], [-74, 20], [-78, 19], [-84, 21],
  ],
  // South America
  [
    [-79, 9], [-75, 11], [-71, 12], [-62, 10], [-52, 5], [-49, 0], [-35, -6], [-35, -10],
    [-39, -16], [-41, -22], [-48, -26], [-53, -33], [-58, -38], [-64, -42], [-67, -48],
    [-68, -55], [-74, -53], [-75, -46], [-73, -38], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-79, 2],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 43], [-5, 48], [2, 51], [6, 53], [9, 55], [8, 58], [5, 61],
    [11, 65], [18, 69], [28, 71], [32, 69], [40, 67], [44, 66], [58, 68], [60, 55],
    [52, 47], [47, 46], [40, 44], [36, 45], [29, 45], [29, 41], [26, 40], [23, 37],
    [20, 39], [18, 41], [16, 38], [14, 41], [12, 44], [9, 44], [5, 43], [3, 42], [0, 39], [-5, 36],
  ],
  // Islands North Atlantic
  [
    [-6, 50], [-5, 54], [-3, 58], [0, 57], [2, 53], [1, 51], [-3, 50],
  ],
  [
    [-10, 52], [-9, 55], [-6, 55], [-6, 52],
  ],
  [
    [-24, 64], [-18, 66.5], [-14, 65], [-19, 63.5],
  ],
  // Africa
  [
    [-17, 15], [-17, 21], [-13, 28], [-6, 36], [3, 37], [10, 37], [12, 33], [24, 32],
    [32, 31], [34, 27], [39, 20], [43, 12], [51, 12], [49, 5], [41, -2], [40, -10],
    [35, -18], [35, -24], [31, -30], [26, -34], [18, -34], [16, -28], [13, -18],
    [12, -6], [9, 4], [3, 6], [-2, 5], [-8, 4], [-13, 8],
  ],
  // Madagascar
  [
    [44, -16], [49, -12], [50, -16], [48, -24], [44, -25], [43, -20],
  ],
  // Eurasia / Asia
  [
    [26, 40], [35, 42], [41, 42], [49, 40], [53, 45], [47, 46], [52, 47], [60, 55],
    [58, 68], [72, 72], [90, 75], [110, 74], [130, 72], [150, 71], [172, 68], [178, 65],
    [162, 59], [156, 51], [142, 54], [140, 46], [132, 43], [129, 35], [126, 35], [124, 40],
    [120, 39], [122, 35], [122, 30], [119, 25], [114, 22], [108, 21], [109, 13], [105, 9],
    [101, 13], [99, 8], [103, 1], [100, 4], [97, 16], [92, 21], [88, 22], [85, 19],
    [80, 13], [77, 8], [73, 16], [72, 22], [67, 25], [60, 25], [56, 26], [51, 24],
    [55, 22], [59, 20], [52, 15], [44, 13], [41, 18], [37, 25], [35, 30], [36, 36], [27, 37],
  ],
  // East & SE Asian Archipelagos
  [
    [130, 33], [136, 34], [141, 36], [142, 41], [145, 44], [141, 45], [139, 40], [135, 36], [131, 34],
  ],
  [
    [95, 5], [99, 3], [105, -3], [104, -6], [100, -2], [95, 3],
  ],
  [
    [106, -6], [114, -7], [114, -8.8], [106, -7.8],
  ],
  [
    [109, 2], [117, 6], [118, 1], [115, -4], [110, -3],
  ],
  [
    [120, 18], [123, 16], [126, 9], [124, 6], [121, 11], [120, 15],
  ],
  [
    [132, -2], [141, -3], [148, -7], [150, -10], [142, -8], [135, -5],
  ],
  // Australia & New Zealand
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [136, -15], [141, -17], [143, -11],
    [146, -17], [150, -22], [153, -28], [150, -36], [146, -39], [140, -38], [136, -35],
    [131, -32], [124, -34], [115, -34], [113, -26],
  ],
  [
    [172, -35], [178, -38], [175, -41], [172, -40],
  ],
  [
    [167, -45], [171, -42], [173, -44], [169, -47],
  ],
]

function pointInPoly(lon: number, lat: number, poly: readonly LonLat[]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0]
    const yi = poly[i][1]
    const xj = poly[j][0]
    const yj = poly[j][1]
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function isLand(lon: number, lat: number): boolean {
  for (let i = 0; i < WORLD_POLYGONS.length; i++) {
    if (pointInPoly(lon, lat, WORLD_POLYGONS[i])) return true
  }
  return false
}

const MAP_W = 1000
const MAP_H = 490
const LAT_MAX = 80
const LAT_MIN = -58

function millerYRaw(latDeg: number): number {
  const rad = (Math.max(-84, Math.min(84, latDeg)) * Math.PI) / 180
  return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * rad))
}

const Y_TOP = millerYRaw(LAT_MAX)
const Y_BOT = millerYRaw(LAT_MIN)

function projectLonLat(lon: number, lat: number): [number, number] {
  const x = ((lon + 170) / 350) * MAP_W
  const my = millerYRaw(lat)
  const y = ((Y_TOP - my) / (Y_TOP - Y_BOT)) * MAP_H
  return [x, y]
}

function unprojectToLonLat(x: number, y: number): [number, number] {
  const lon = (x / MAP_W) * 350 - 170
  const my = Y_TOP - (y / MAP_H) * (Y_TOP - Y_BOT)
  const rad = (Math.atan(Math.exp(my / 1.25)) - Math.PI / 4) / 0.4
  const lat = (rad * 180) / Math.PI
  return [lon, lat]
}

/**
 * Pure anonymous geographic coordinates for signal arcs (zero city/country names)
 */
const SIGNAL_NODES: readonly LonLat[] = [
  [-122.4, 37.8],
  [-74.0, 40.7],
  [-46.6, -23.5],
  [-4.0, 5.3],
  [-0.1, 51.5],
  [8.5, 47.4],
  [28.0, -26.2],
  [55.3, 25.2],
  [77.2, 28.6],
  [103.8, 1.3],
  [114.2, 22.3],
  [139.7, 35.7],
  [151.2, -33.9],
]

const SIGNAL_PAIRS: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 4],
  [4, 3],
  [3, 1],
  [4, 7],
  [5, 9],
  [7, 11],
  [9, 11],
  [1, 2],
  [3, 6],
  [10, 12],
  [11, 0],
  [8, 4],
  [6, 9],
]

function quadBezierPoint(
  p0x: number,
  p0y: number,
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  t: number,
): [number, number] {
  const inv = 1 - t
  return [
    inv * inv * p0x + 2 * inv * t * cx + t * t * p1x,
    inv * inv * p0y + 2 * inv * t * cy + t * t * p1y,
  ]
}

/**
 * Pure Open-Air SignalMapCanvas — Zero text labels, zero city/country names.
 * Dotted world map + glowing nodes + sky-blue arcing signals.
 */
function SignalMapCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false })
  const viewTransformRef = useRef<{ scale: number; ox: number; oy: number; isMobile: boolean }>({
    scale: 1,
    ox: 0,
    oy: 0,
    isMobile: false,
  })

  const landDots = useMemo(() => {
    const dots: { x: number; y: number; seed: number }[] = []
    const stepX = 7.8
    const stepY = 7.2
    let row = 0
    for (let y = 16; y <= MAP_H - 14; y += stepY, row++) {
      const offsetX = row % 2 === 1 ? stepX * 0.5 : 0
      for (let x = 14 + offsetX; x <= MAP_W - 14; x += stepX) {
        const [lon, lat] = unprojectToLonLat(x, y)
        if (lon < -169 || lon > 179 || lat > 81 || lat < -56) continue
        if (isLand(lon, lat)) {
          dots.push({
            x,
            y,
            seed: Math.sin(x * 0.13 + y * 0.21) * Math.PI,
          })
        }
      }
    }
    return dots
  }, [])

  const projectedNodes = useMemo(() => {
    return SIGNAL_NODES.map(([lon, lat]) => {
      const [x, y] = projectLonLat(lon, lat)
      return { x, y }
    })
  }, [])

  const projectedRoutes = useMemo(() => {
    return SIGNAL_PAIRS.map(([fromIdx, toIdx]) => {
      const a = projectedNodes[fromIdx]
      const b = projectedNodes[toIdx]
      const mx = (a.x + b.x) * 0.5
      const my = (a.y + b.y) * 0.5
      const dist = Math.hypot(b.x - a.x, b.y - a.y)
      const lift = Math.min(130, Math.max(32, dist * 0.31))
      return {
        ax: a.x,
        ay: a.y,
        bx: b.x,
        by: b.y,
        cx: mx,
        cy: my - lift,
        dist,
      }
    })
  }, [projectedNodes])

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = 1

    const updateSize = () => {
      const rect = wrap.getBoundingClientRect()
      if (rect.width < 10 || rect.height < 10) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)

      const isMobile = rect.width < 640
      if (isMobile) {
        const visibleMapW = 890
        const uniScale = rect.width / visibleMapW
        const ox = -62 * uniScale
        const contentH = MAP_H * uniScale
        const oy = (rect.height - contentH) * 0.54
        viewTransformRef.current = { scale: uniScale, ox, oy, isMobile: true }
      } else {
        const uniScale = Math.min(rect.width / MAP_W, rect.height / MAP_H)
        const ox = (rect.width - MAP_W * uniScale) * 0.5
        const oy = (rect.height - MAP_H * uniScale) * 0.5
        viewTransformRef.current = { scale: uniScale, ox, oy, isMobile: false }
      }
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(wrap)

    interface ActiveSignal {
      routeIdx: number
      progress: number
      speed: number
    }

    interface NodePulse {
      x: number
      y: number
      age: number
    }

    const activeSignals: ActiveSignal[] = [
      { routeIdx: 0, progress: 0.18, speed: 0.42 },
      { routeIdx: 2, progress: 0.55, speed: 0.46 },
      { routeIdx: 6, progress: 0.12, speed: 0.44 },
      { routeIdx: 9, progress: 0.36, speed: 0.4 },
    ]
    const pulses: NodePulse[] = []

    let spawnClock = 0
    let routeCursor = 3
    let lastNow = performance.now()
    let rafId = 0

    const spawnSignal = () => {
      routeCursor = (routeCursor + 1) % projectedRoutes.length
      const rt = projectedRoutes[routeCursor]
      activeSignals.push({
        routeIdx: routeCursor,
        progress: 0,
        speed: Math.max(0.32, Math.min(0.55, 205 / Math.max(120, rt.dist))),
      })
      pulses.push({ x: rt.ax, y: rt.ay, age: 0 })
    }

    const render = (now: number) => {
      rafId = requestAnimationFrame(render)
      if (document.hidden) return

      const dt = Math.min(0.05, (now - lastNow) / 1000)
      lastNow = now
      const tSec = now * 0.001
      const reduced = prefersReducedMotion()
      const { scale: uScale, ox, oy, isMobile } = viewTransformRef.current

      ctx.save()
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.scale(dpr, dpr)
      ctx.translate(ox, oy)
      ctx.scale(uScale, uScale)

      // 1) Gentle open-air sky-blue glow
      const bgGlow = ctx.createRadialGradient(MAP_W * 0.5, MAP_H * 0.48, 10, MAP_W * 0.5, MAP_H * 0.48, MAP_W * 0.48)
      bgGlow.addColorStop(0, isMobile ? 'rgba(56, 189, 248, 0.05)' : 'rgba(56, 189, 248, 0.07)')
      bgGlow.addColorStop(0.65, 'rgba(186, 230, 253, 0.025)')
      bgGlow.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = bgGlow
      ctx.fillRect(0, -40, MAP_W, MAP_H + 80)

      // 2) Dotted World Landmasses (Zero text labels)
      const ptr = pointerRef.current
      const baseDotR = isMobile ? 1.55 : 1.4
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i]
        const wave = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(d.x * 0.014 - tSec * 1.1 + d.seed)
        let boost = 0
        if (ptr.active) {
          const pd = Math.hypot(d.x - ptr.x, d.y - ptr.y)
          if (pd < 85) boost = (1 - pd / 85) * 0.85
        }

        if (boost > 0.05) {
          ctx.fillStyle = `rgba(14, 165, 233, ${(0.34 + boost * 0.6).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(d.x, d.y, baseDotR + boost * 0.65, 0, Math.PI * 2)
          ctx.fill()
        } else if (wave > 0.82) {
          ctx.fillStyle = `rgba(14, 165, 233, ${(0.22 + (wave - 0.82) * 0.75).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(d.x, d.y, baseDotR * 1.04, 0, Math.PI * 2)
          ctx.fill()
        } else {
          const alpha = isMobile ? 0.11 + wave * 0.065 : 0.15 + wave * 0.08
          ctx.fillStyle = `rgba(15, 23, 42, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(d.x, d.y, baseDotR, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 3) Subtle Guide Arcs
      for (let i = 0; i < projectedRoutes.length; i++) {
        const r = projectedRoutes[i]
        ctx.strokeStyle = isMobile ? 'rgba(14, 165, 233, 0.1)' : 'rgba(14, 165, 233, 0.135)'
        ctx.lineWidth = 0.9 / Math.max(0.65, uScale)
        ctx.beginPath()
        ctx.moveTo(r.ax, r.ay)
        ctx.quadraticCurveTo(r.cx, r.cy, r.bx, r.by)
        ctx.stroke()
      }

      // 4) Live Arcing Signal Comets
      const maxSignals = isMobile ? 4 : 6
      const spawnEvery = isMobile ? 1.2 : 0.95
      if (!reduced) {
        spawnClock += dt
        if (spawnClock >= spawnEvery && activeSignals.length < maxSignals) {
          spawnClock = 0
          spawnSignal()
        }
      }

      for (let i = activeSignals.length - 1; i >= 0; i--) {
        const sig = activeSignals[i]
        if (!reduced) sig.progress += dt * sig.speed
        const r = projectedRoutes[sig.routeIdx]

        if (sig.progress >= 1) {
          pulses.push({ x: r.bx, y: r.by, age: 0 })
          if (!reduced) {
            activeSignals.splice(i, 1)
            continue
          } else {
            sig.progress = 0.55
          }
        }

        const headT = Math.min(1, sig.progress)
        const tailSpan = 0.27
        const tailT = Math.max(0, headT - tailSpan)
        const steps = 20

        for (let s = 0; s < steps; s++) {
          const t0 = tailT + ((headT - tailT) * s) / steps
          const t1 = tailT + ((headT - tailT) * (s + 1)) / steps
          const frac = (s + 1) / steps
          const [x0, y0] = quadBezierPoint(r.ax, r.ay, r.cx, r.cy, r.bx, r.by, t0)
          const [x1, y1] = quadBezierPoint(r.ax, r.ay, r.cx, r.cy, r.bx, r.by, t1)

          ctx.strokeStyle =
            frac > 0.84
              ? `rgba(2, 132, 199, ${(frac * 0.95).toFixed(3)})`
              : `rgba(56, 189, 248, ${(Math.pow(frac, 1.6) * 0.88).toFixed(3)})`
          ctx.lineWidth = (0.9 + frac * 2.0) / Math.max(0.7, uScale)
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(x0, y0)
          ctx.lineTo(x1, y1)
          ctx.stroke()
        }

        const [hx, hy] = quadBezierPoint(r.ax, r.ay, r.cx, r.cy, r.bx, r.by, headT)
        const haloR = isMobile ? 15 : 12.5
        const headHalo = ctx.createRadialGradient(hx, hy, 0, hx, hy, haloR)
        headHalo.addColorStop(0, 'rgba(56, 189, 248, 0.68)')
        headHalo.addColorStop(0.45, 'rgba(56, 189, 248, 0.24)')
        headHalo.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = headHalo
        ctx.beginPath()
        ctx.arc(hx, hy, haloR, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#0284c7'
        ctx.beginPath()
        ctx.arc(hx, hy, isMobile ? 3.2 : 2.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(hx, hy, isMobile ? 1.5 : 1.2, 0, Math.PI * 2)
        ctx.fill()
      }

      // 5) Expanding Sonar Ripples
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.age += dt * 1.1
        if (p.age >= 1) {
          pulses.splice(i, 1)
          continue
        }
        const radius = 4 + p.age * 21
        const alpha = (1 - p.age) * 0.58
        ctx.strokeStyle = `rgba(14, 165, 233, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1.4 / Math.max(0.7, uScale)
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // 6) Pure Signal Nodes (Zero text labels)
      projectedNodes.forEach((node) => {
        const breathe = reduced ? 1 : 0.85 + 0.25 * Math.sin(tSec * 2.4 + node.x * 0.05)

        const aura = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 10.5)
        aura.addColorStop(0, 'rgba(56, 189, 248, 0.34)')
        aura.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(node.x, node.y, 10.5 * breathe, 0, Math.PI * 2)
        ctx.fill()

        const ringR = 3.8 / Math.max(0.72, uScale)
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(node.x, node.y, ringR, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = '#38bdf8'
        ctx.lineWidth = 1.35 / Math.max(0.72, uScale)
        ctx.beginPath()
        ctx.arc(node.x, node.y, ringR, 0, Math.PI * 2)
        ctx.stroke()

        ctx.fillStyle = '#0f172a'
        ctx.beginPath()
        ctx.arc(node.x, node.y, 1.75 / Math.max(0.72, uScale), 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.restore()
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [landDots, projectedNodes, projectedRoutes])

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const { scale, ox, oy } = viewTransformRef.current
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    pointerRef.current = {
      x: (px - ox) / Math.max(0.01, scale),
      y: (py - oy) / Math.max(0.01, scale),
      active: true,
    }
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false
      }}
      className="relative -mx-4 h-[19.5rem] w-[calc(100%+2rem)] select-none overflow-hidden sm:mx-0 sm:h-auto sm:aspect-[2/1] sm:w-full"
    >
      <canvas ref={canvasRef} aria-label="Carte mondiale des flux simulés AMSter-Trade" className="block h-full w-full" />
    </div>
  )
}

export function SignalMapSection({
  ready,
  onOpenFeature,
}: {
  ready: boolean
  onOpenFeature: (slug: FeatureSlug) => void
}) {
  return (
    <section id="signal-map" aria-label="Réseau mondial de flux simulés" className="bg-white">
      <div className="shell px-4 py-16 sm:px-8 sm:py-22 lg:py-28">
        {/* Airy Open-Air Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <Reveal ready={ready} y={12}>
              <Eyebrow bordered live>
                Flux Temps Réel · Multi-Marchés Simulés
              </Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              ready={ready}
              delay={100}
              text="Connecté en temps réel aux marchés mondiaux."
              className="mt-4 max-w-[24ch] text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#111111] sm:text-5xl"
            />
          </div>

          <Reveal ready={ready} y={12} delay={160}>
            <PillButton
              variant="outline"
              withArrow
              arrow="up-right"
              onClick={() => onOpenFeature('explorer-live-news')}
            >
              Explorer les flux en direct
            </PillButton>
          </Reveal>
        </div>

        {/* Pure Nameless Dotted World Signal Map */}
        <Reveal ready={ready} y={28} tension={180} friction={26}>
          <SignalMapCanvas />
        </Reveal>
      </div>
    </section>
  )
}
