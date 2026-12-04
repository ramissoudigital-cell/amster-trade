import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import type { FeatureSlug } from '../data/featureCatalog'
import { prefersReducedMotion } from '../lib/spring'
import { Eyebrow, LineReveal, PillButton, Reveal } from './Primitives'

type LonLat = readonly [number, number]

/**
 * Accurate coastline polygons [lon, lat] for Miller-projected dotted world map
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
  // Cuba & Hispaniola
  [
    [-85, 22], [-79, 23], [-74, 20], [-78, 19], [-84, 21],
  ],
  // South America
  [
    [-79, 9], [-75, 11], [-71, 12], [-62, 10], [-52, 5], [-49, 0], [-35, -6], [-35, -10],
    [-39, -16], [-41, -22], [-48, -26], [-53, -33], [-58, -38], [-64, -42], [-67, -48],
    [-68, -55], [-74, -53], [-75, -46], [-73, -38], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-79, 2],
  ],
  // Europe (Continental + Scandinavia + Iberia + Italy + Balkans)
  [
    [-9, 37], [-9, 43], [-2, 43], [-5, 48], [2, 51], [6, 53], [9, 55], [8, 58], [5, 61],
    [11, 65], [18, 69], [28, 71], [32, 69], [40, 67], [44, 66], [58, 68], [60, 55],
    [52, 47], [47, 46], [40, 44], [36, 45], [29, 45], [29, 41], [26, 40], [23, 37],
    [20, 39], [18, 41], [16, 38], [14, 41], [12, 44], [9, 44], [5, 43], [3, 42], [0, 39], [-5, 36],
  ],
  // Great Britain & Ireland & Iceland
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
  // Eurasia / Asia (Anatolia, Arabia, Siberia, India, China, SE Asia)
  [
    [26, 40], [35, 42], [41, 42], [49, 40], [53, 45], [47, 46], [52, 47], [60, 55],
    [58, 68], [72, 72], [90, 75], [110, 74], [130, 72], [150, 71], [172, 68], [178, 65],
    [162, 59], [156, 51], [142, 54], [140, 46], [132, 43], [129, 35], [126, 35], [124, 40],
    [120, 39], [122, 35], [122, 30], [119, 25], [114, 22], [108, 21], [109, 13], [105, 9],
    [101, 13], [99, 8], [103, 1], [100, 4], [97, 16], [92, 21], [88, 22], [85, 19],
    [80, 13], [77, 8], [73, 16], [72, 22], [67, 25], [60, 25], [56, 26], [51, 24],
    [55, 22], [59, 20], [52, 15], [44, 13], [41, 18], [37, 25], [35, 30], [36, 36], [27, 37],
  ],
  // Japan
  [
    [130, 33], [136, 34], [141, 36], [142, 41], [145, 44], [141, 45], [139, 40], [135, 36], [131, 34],
  ],
  // Sumatra, Java, Borneo, Philippines, New Guinea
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
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [136, -15], [141, -17], [143, -11],
    [146, -17], [150, -22], [153, -28], [150, -36], [146, -39], [140, -38], [136, -35],
    [131, -32], [124, -34], [115, -34], [113, -26],
  ],
  // New Zealand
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

// Miller cylindrical projection -> normalized [0..1, 0..1] on a 1000 x 500 map canvas
const MAP_W = 1000
const MAP_H = 500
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

interface CityHub {
  id: string
  name: string
  market: string
  lon: number
  lat: number
  labelOffset: [number, number]
}

const CITY_HUBS: readonly CityHub[] = [
  { id: 'ams', name: 'Amsterdam', market: 'Euronext • AMS', lon: 4.9, lat: 52.4, labelOffset: [0, -14] },
  { id: 'nyc', name: 'New York', market: 'NYSE • NASDAQ', lon: -74.0, lat: 40.7, labelOffset: [-10, 16] },
  { id: 'lon', name: 'Londres', market: 'LSE • Forex', lon: -0.1, lat: 51.5, labelOffset: [-34, -2] },
  { id: 'zrh', name: 'Zurich', market: 'SIX • XAU/CHF', lon: 8.5, lat: 47.4, labelOffset: [26, 13] },
  { id: 'abj', name: 'Abidjan', market: 'BRVM • XOF', lon: -4.0, lat: 5.3, labelOffset: [0, 17] },
  { id: 'gru', name: 'São Paulo', market: 'B3 • LATAM', lon: -46.6, lat: -23.5, labelOffset: [0, 17] },
  { id: 'dxb', name: 'Dubaï', market: 'DFM • MENA', lon: 55.3, lat: 25.2, labelOffset: [0, 16] },
  { id: 'sin', name: 'Singapour', market: 'SGX • Crypto', lon: 103.8, lat: 1.3, labelOffset: [0, 17] },
  { id: 'hkg', name: 'Hong Kong', market: 'HKEX • Asie', lon: 114.2, lat: 22.3, labelOffset: [-6, -13] },
  { id: 'tyo', name: 'Tokyo', market: 'TSE • USD/JPY', lon: 139.7, lat: 35.7, labelOffset: [16, -12] },
  { id: 'syd', name: 'Sydney', market: 'ASX • AUD', lon: 151.2, lat: -33.9, labelOffset: [0, 16] },
  { id: 'sfo', name: 'San Francisco', market: 'Tech • IA', lon: -122.4, lat: 37.8, labelOffset: [-10, 16] },
]

interface SignalRouteDef {
  from: string
  to: string
  pair: string
  latency: string
}

const SIGNAL_ROUTES: readonly SignalRouteDef[] = [
  { from: 'ams', to: 'nyc', pair: 'BTC/USD • WebSocket', latency: '18 ms' },
  { from: 'nyc', to: 'lon', pair: 'EUR/USD • Forex', latency: '14 ms' },
  { from: 'ams', to: 'abj', pair: 'USD/XOF • Cloud Sync', latency: '24 ms' },
  { from: 'lon', to: 'tyo', pair: 'USD/JPY • Orderflow', latency: '39 ms' },
  { from: 'sfo', to: 'nyc', pair: 'NASDAQ • Signaux IA', latency: '11 ms' },
  { from: 'zrh', to: 'dxb', pair: 'XAU/USD • Or Simulé', latency: '19 ms' },
  { from: 'dxb', to: 'sin', pair: 'ETH/USDT • Flux HD', latency: '22 ms' },
  { from: 'sin', to: 'tyo', pair: 'Nikkei • Screener IA', latency: '16 ms' },
  { from: 'nyc', to: 'gru', pair: 'S&P 500 • Multi-Chart', latency: '27 ms' },
  { from: 'hkg', to: 'syd', pair: 'AUD/USD • Dark Pool', latency: '25 ms' },
  { from: 'abj', to: 'nyc', pair: 'Portefeuille 10 000 $', latency: '31 ms' },
  { from: 'tyo', to: 'sfo', pair: 'SuperTrend AI • 60 FPS', latency: '34 ms' },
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
 * SignalMapCanvas — "A dotted world map with signals arcing between cities"
 * Adapted strictly to AMSter-Trade's Blanc (#ffffff), Noir (#050912/#0a0a0a), Bleu clair (#38bdf8/#bae6fd) palette.
 */
function SignalMapCanvas({
  onRouteTelemetry,
  selectedCity,
  onSelectCity,
}: {
  onRouteTelemetry: (info: SignalRouteDef) => void
  selectedCity: string | null
  onSelectCity: (id: string | null) => void
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false })
  const telemetryCbRef = useRef(onRouteTelemetry)
  telemetryCbRef.current = onRouteTelemetry

  const selectedCityRef = useRef(selectedCity)
  selectedCityRef.current = selectedCity

  // Precompute dotted world landmass coordinates once
  const landDots = useMemo(() => {
    const dots: { x: number; y: number; seed: number }[] = []
    const stepX = 7.2
    const stepY = 6.6
    let row = 0
    for (let y = 18; y <= MAP_H - 16; y += stepY, row++) {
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

  // Precompute projected city hubs & arc control points
  const projectedCities = useMemo(() => {
    const map = new Map<string, CityHub & { x: number; y: number }>()
    CITY_HUBS.forEach((c) => {
      const [x, y] = projectLonLat(c.lon, c.lat)
      map.set(c.id, { ...c, x, y })
    })
    return map
  }, [])

  const projectedRoutes = useMemo(() => {
    return SIGNAL_ROUTES.map((r) => {
      const a = projectedCities.get(r.from)!
      const b = projectedCities.get(r.to)!
      const mx = (a.x + b.x) * 0.5
      const my = (a.y + b.y) * 0.5
      const dist = Math.hypot(b.x - a.x, b.y - a.y)
      // Elevated skyward arc proportional to inter-city distance
      const lift = Math.min(145, Math.max(36, dist * 0.34))
      return {
        ...r,
        ax: a.x,
        ay: a.y,
        bx: b.x,
        by: b.y,
        cx: mx,
        cy: my - lift,
        dist,
      }
    })
  }, [projectedCities])

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let scaleX = 1
    let scaleY = 1

    const updateSize = () => {
      const rect = wrap.getBoundingClientRect()
      if (rect.width < 10 || rect.height < 10) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      scaleX = canvas.width / MAP_W
      scaleY = canvas.height / MAP_H
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(wrap)

    interface ActiveSignal {
      routeIdx: number
      progress: number
      speed: number
    }

    interface CityPulse {
      x: number
      y: number
      age: number
    }

    const activeSignals: ActiveSignal[] = [
      { routeIdx: 0, progress: 0.18, speed: 0.44 },
      { routeIdx: 2, progress: 0.52, speed: 0.48 },
      { routeIdx: 3, progress: 0.74, speed: 0.36 },
      { routeIdx: 6, progress: 0.05, speed: 0.46 },
      { routeIdx: 8, progress: 0.38, speed: 0.42 },
    ]
    const pulses: CityPulse[] = []

    let spawnClock = 0
    let routeCursor = 4
    let lastNow = performance.now()
    let rafId = 0

    const spawnSignal = (forcedCityId?: string | null) => {
      let candidates = projectedRoutes.map((_, idx) => idx)
      if (forcedCityId) {
        const filtered = candidates.filter(
          (i) => projectedRoutes[i].from === forcedCityId || projectedRoutes[i].to === forcedCityId,
        )
        if (filtered.length > 0) candidates = filtered
      }
      routeCursor = (routeCursor + 1) % candidates.length
      const chosen = candidates[routeCursor]
      const rt = projectedRoutes[chosen]
      activeSignals.push({
        routeIdx: chosen,
        progress: 0,
        speed: Math.max(0.32, Math.min(0.58, 210 / Math.max(120, rt.dist))),
      })
      pulses.push({ x: rt.ax, y: rt.ay, age: 0 })
      telemetryCbRef.current(rt)
    }

    const render = (now: number) => {
      rafId = requestAnimationFrame(render)
      if (document.hidden) return

      const dt = Math.min(0.05, (now - lastNow) / 1000)
      lastNow = now
      const tSec = now * 0.001
      const reduced = prefersReducedMotion()

      ctx.save()
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.scale(scaleX, scaleY)

      // 1) Subtle atmospheric cyan halo in center of world map
      const bgGlow = ctx.createRadialGradient(MAP_W * 0.5, MAP_H * 0.46, 20, MAP_W * 0.5, MAP_H * 0.46, MAP_W * 0.52)
      bgGlow.addColorStop(0, 'rgba(56, 189, 248, 0.085)')
      bgGlow.addColorStop(0.6, 'rgba(14, 165, 233, 0.025)')
      bgGlow.addColorStop(1, 'rgba(3, 7, 18, 0)')
      ctx.fillStyle = bgGlow
      ctx.fillRect(0, 0, MAP_W, MAP_H)

      // Subtle Equator & Tropic Hairlines
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.05)'
      ctx.lineWidth = 1
      ctx.setLineDash([3, 6])
      for (const latLine of [0, 23.5, -23.5]) {
        const [, ly] = projectLonLat(0, latLine)
        ctx.beginPath()
        ctx.moveTo(20, ly)
        ctx.lineTo(MAP_W - 20, ly)
        ctx.stroke()
      }
      ctx.setLineDash([])

      // 2) Dotted World Landmasses (Crisp White + Sky-Blue Wave & Pointer Illumination)
      const ptr = pointerRef.current
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i]
        const wave = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(d.x * 0.014 - tSec * 1.15 + d.seed)
        let boost = 0
        if (ptr.active) {
          const pd = Math.hypot(d.x - ptr.x, d.y - ptr.y)
          if (pd < 85) boost = (1 - pd / 85) * 0.75
        }

        if (boost > 0.06) {
          ctx.fillStyle = `rgba(125, 211, 252, ${(0.28 + boost * 0.65).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(d.x, d.y, 1.55 + boost * 0.7, 0, Math.PI * 2)
          ctx.fill()
        } else {
          const alpha = 0.16 + wave * 0.11
          ctx.fillStyle = wave > 0.82 ? `rgba(186, 230, 253, ${(alpha + 0.08).toFixed(3)})` : `rgba(255, 255, 255, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(d.x, d.y, 1.4, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 3) Faint Persistent Network Arcs Between Cities
      const sel = selectedCityRef.current
      for (let i = 0; i < projectedRoutes.length; i++) {
        const r = projectedRoutes[i]
        const highlighted = sel && (r.from === sel || r.to === sel)
        ctx.strokeStyle = highlighted ? 'rgba(56, 189, 248, 0.34)' : 'rgba(56, 189, 248, 0.09)'
        ctx.lineWidth = highlighted ? 1.35 : 0.9
        ctx.beginPath()
        ctx.moveTo(r.ax, r.ay)
        ctx.quadraticCurveTo(r.cx, r.cy, r.bx, r.by)
        ctx.stroke()
      }

      // 4) Update & Render Live Arcing Signal Comets
      if (!reduced) {
        spawnClock += dt
        if (spawnClock >= 0.95 && activeSignals.length < 7) {
          spawnClock = 0
          spawnSignal(sel)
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

        // Draw smooth glowing comet tail (22 segments from tail -> head)
        const headT = Math.min(1, sig.progress)
        const tailSpan = 0.28
        const tailT = Math.max(0, headT - tailSpan)
        const steps = 22

        for (let s = 0; s < steps; s++) {
          const t0 = tailT + ((headT - tailT) * s) / steps
          const t1 = tailT + ((headT - tailT) * (s + 1)) / steps
          const frac = (s + 1) / steps
          const [x0, y0] = quadBezierPoint(r.ax, r.ay, r.cx, r.cy, r.bx, r.by, t0)
          const [x1, y1] = quadBezierPoint(r.ax, r.ay, r.cx, r.cy, r.bx, r.by, t1)

          ctx.strokeStyle =
            frac > 0.82
              ? `rgba(255, 255, 255, ${(frac * 0.95).toFixed(3)})`
              : `rgba(56, 189, 248, ${(Math.pow(frac, 1.7) * 0.92).toFixed(3)})`
          ctx.lineWidth = 0.9 + frac * 2.1
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(x0, y0)
          ctx.lineTo(x1, y1)
          ctx.stroke()
        }

        // Blazing White + Sky-Blue Signal Head Glow
        const [hx, hy] = quadBezierPoint(r.ax, r.ay, r.cx, r.cy, r.bx, r.by, headT)
        const headHalo = ctx.createRadialGradient(hx, hy, 0, hx, hy, 13)
        headHalo.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
        headHalo.addColorStop(0.35, 'rgba(56, 189, 248, 0.65)')
        headHalo.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = headHalo
        ctx.beginPath()
        ctx.arc(hx, hy, 13, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(hx, hy, 2.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // 5) Expanding Sonar Arrival / Departure Ripples on Cities
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.age += dt * 1.15
        if (p.age >= 1) {
          pulses.splice(i, 1)
          continue
        }
        const radius = 3.5 + p.age * 20
        const alpha = (1 - p.age) * 0.72
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // 6) City Hub Nodes & Crisp Labels
      CITY_HUBS.forEach((c) => {
        const node = projectedCities.get(c.id)!
        const isHQ = c.id === 'ams'
        const isSel = sel === c.id
        const breathe = reduced ? 1 : 0.85 + 0.25 * Math.sin(tSec * 2.6 + node.x * 0.05)

        // Outer soft sky aura
        const auraR = isHQ || isSel ? 13 : 9
        const aura = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, auraR)
        aura.addColorStop(0, isHQ || isSel ? 'rgba(56, 189, 248, 0.75)' : 'rgba(56, 189, 248, 0.45)')
        aura.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(node.x, node.y, auraR * breathe, 0, Math.PI * 2)
        ctx.fill()

        // Outer crisp cyan ring
        ctx.strokeStyle = isHQ || isSel ? '#ffffff' : '#38bdf8'
        ctx.lineWidth = isHQ || isSel ? 1.6 : 1.2
        ctx.beginPath()
        ctx.arc(node.x, node.y, isHQ || isSel ? 4.8 : 3.6, 0, Math.PI * 2)
        ctx.stroke()

        // Solid white core
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(node.x, node.y, isHQ || isSel ? 2.5 : 1.9, 0, Math.PI * 2)
        ctx.fill()

        // City Name Label
        const lx = node.x + c.labelOffset[0]
        const ly = node.y + c.labelOffset[1]
        ctx.font = `${isHQ || isSel ? 700 : 600} 10.5px Onest, system-ui, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = isHQ || isSel ? '#ffffff' : 'rgba(226, 240, 252, 0.78)'
        ctx.fillText(c.name, lx, ly)
      })

      ctx.restore()
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [landDots, projectedCities, projectedRoutes])

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current = {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * MAP_W,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * MAP_H,
      active: true,
    }
  }

  const handleCanvasClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const mx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * MAP_W
    const my = ((e.clientY - rect.top) / Math.max(1, rect.height)) * MAP_H

    let closest: string | null = null
    let bestDist = 28
    projectedCities.forEach((c) => {
      const d = Math.hypot(c.x - mx, c.y - my)
      if (d < bestDist) {
        bestDist = d
        closest = c.id
      }
    })
    onSelectCity(closest === selectedCity ? null : closest)
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false
      }}
      onClick={handleCanvasClick}
      className="relative aspect-[2/1] min-h-[15.5rem] w-full cursor-crosshair select-none overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#050912] sm:rounded-[1.6rem]"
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
  const [liveRoute, setLiveRoute] = useState<SignalRouteDef>(SIGNAL_ROUTES[0])
  const [selectedCity, setSelectedCity] = useState<string | null>(null)

  const fromName = CITY_HUBS.find((c) => c.id === liveRoute.from)?.name ?? 'Amsterdam'
  const toName = CITY_HUBS.find((c) => c.id === liveRoute.to)?.name ?? 'New York'

  return (
    <section id="signal-map" aria-label="Réseau mondial de flux simulés" className="bg-white">
      <div className="shell px-4 pb-14 sm:px-8 sm:pb-20 lg:pb-28">
        <Reveal ready={ready} y={36} scale={0.99} tension={180} friction={26}>
          <div className="overflow-hidden rounded-[1.5rem] bg-ink p-5 text-white shadow-[0_24px_70px_rgba(3,7,18,0.16)] sm:rounded-card sm:p-8 lg:p-12">
            {/* Header Row */}
            <div className="mb-6 flex flex-col justify-between gap-5 lg:mb-9 lg:flex-row lg:items-end">
              <div>
                <Eyebrow tone="light" live>
                  Flux Mondiaux WebSocket · 12 Places Financières
                </Eyebrow>
                <LineReveal
                  as="h2"
                  ready={ready}
                  delay={100}
                  text="Connecté en temps réel aux marchés du monde entier."
                  className="mt-3 max-w-[24ch] text-2xl font-semibold leading-[1.14] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {selectedCity && (
                  <button
                    type="button"
                    onClick={() => setSelectedCity(null)}
                    className="rounded-full border border-accent/40 bg-accent/14 px-3.5 py-2 text-xs font-semibold text-accent-soft transition-colors hover:bg-accent/22"
                  >
                    Filtre actif : {CITY_HUBS.find((c) => c.id === selectedCity)?.name} ✕
                  </button>
                )}
                <PillButton
                  variant="light"
                  withArrow
                  arrow="up-right"
                  onClick={() => onOpenFeature('explorer-live-news')}
                >
                  Explorer les flux en direct
                </PillButton>
              </div>
            </div>

            {/* Interactive Dotted World Signal Map */}
            <SignalMapCanvas
              onRouteTelemetry={setLiveRoute}
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
            />

            {/* Bottom Interactive City Selector Pills + Live Signal Telemetry */}
            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center">
              {/* Quick Hub Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-white/45">
                  Places clés :
                </span>
                {(['ams', 'nyc', 'lon', 'tyo', 'sin', 'abj'] as const).map((id) => {
                  const hub = CITY_HUBS.find((c) => c.id === id)!
                  const active = selectedCity === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedCity(active ? null : id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-accent font-semibold text-obsidian shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                          : 'border border-white/12 bg-white/5 text-white/75 hover:border-accent/50 hover:text-white'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full ${active ? 'bg-obsidian' : 'bg-accent'}`}
                      />
                      {hub.name}
                    </button>
                  )
                })}
              </div>

              {/* Live Signal Telemetry Readout */}
              <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/12 bg-[#050912] px-4 py-2 text-xs lg:self-auto">
                <span className="size-2 shrink-0 animate-pulse rounded-full bg-accent shadow-[0_0_10px_rgba(56,189,248,0.95)]" />
                <span className="font-semibold text-white">
                  {fromName} <span className="text-accent">→</span> {toName}
                </span>
                <span className="hidden text-white/35 sm:inline">•</span>
                <span className="hidden font-medium text-accent-soft sm:inline">{liveRoute.pair}</span>
                <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent">
                  {liveRoute.latency}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
