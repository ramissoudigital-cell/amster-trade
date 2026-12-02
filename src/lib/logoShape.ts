export type V2 = [number, number]

function bezier(p0: V2, p1: V2, p2: V2, steps: number): V2[] {
  const out: V2[] = []
  for (let i = 1; i < steps; i++) {
    const t = i / steps
    const u = 1 - t
    out.push([
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ])
  }
  return out
}

const RAW_PIXEL_PTS: V2[] = [
  [235, 146],
  [367, 146],
  [272, 241],
  ...bezier([272, 241], [282, 211], [281, 206], 4),
  ...bezier([281, 206], [280, 203], [272, 203], 4),
  [177, 205],
  [259, 285],
  [308, 285],
  ...bezier([308, 285], [322, 285], [332, 294], 5),
  [382, 342],
  [326, 342],
  ...bezier([326, 342], [312, 342], [302, 332], 5),
  [260, 291],
  ...bezier([260, 291], [248, 285], [233, 285], 5),
  [196, 285],
  ...bezier([196, 285], [174, 285], [156, 270], 6),
  [91, 203],
  [146, 203],
  ...bezier([146, 203], [170, 203], [186, 191], 6),
]

const CX = 236.5
const CY = 244
const SCALE = 5.4 / 291

export const LOGO_POLY: V2[] = RAW_PIXEL_PTS.map(([px, py]) => [
  Number(((px - CX) * SCALE).toFixed(4)),
  Number(((CY - py) * SCALE).toFixed(4)),
])

export function offsetPolygon(poly: V2[], d: number): V2[] {
  const n = poly.length
  const lines = poly.map((a, i) => {
    const b = poly[(i + 1) % n]
    let dx = b[0] - a[0]
    let dy = b[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    dx /= len
    dy /= len
    const nx = -dy
    const ny = dx
    return { px: a[0] + nx * d, py: a[1] + ny * d, dx, dy, nx, ny }
  })
  return poly.map((p, i) => {
    const l1 = lines[(i - 1 + n) % n]
    const l2 = lines[i]
    const det = l1.dx * l2.dy - l1.dy * l2.dx
    if (Math.abs(det) < 1e-3) return [l2.px, l2.py] as V2
    const t = ((l2.px - l1.px) * l2.dy - (l2.py - l1.py) * l2.dx) / det
    const ix = l1.px + l1.dx * t
    const iy = l1.py + l1.dy * t
    const dist = Math.hypot(ix - p[0], iy - p[1])
    const maxMiter = Math.abs(d) * 3.4
    if (dist > maxMiter && dist > 1e-6) {
      const k = maxMiter / dist
      return [p[0] + (ix - p[0]) * k, p[1] + (iy - p[1]) * k] as V2
    }
    return [ix, iy] as V2
  })
}

export const LOGO_SVG_POINTS = LOGO_POLY.map(([x, y]) => `${x.toFixed(3)},${(-y).toFixed(3)}`).join(' ')
