import * as THREE from 'three'

const TAU = Math.PI * 2
const BLUE = '#38bdf8'

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')!] as const
}

function finishTex(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

/** Crisp architectural white brick-offset scales used on the lower pedestal body. */
export function makeScaleTexture(): THREE.CanvasTexture {
  const W = 1024
  const H = 512
  const cols = 48
  const rows = 20
  const [c, ctx] = makeCanvas(W, H)
  ctx.fillStyle = '#cfd8e3'
  ctx.fillRect(0, 0, W, H)

  const tw = W / cols
  const th = H / rows
  for (let r = 0; r < rows; r++) {
    for (let i = -1; i <= cols; i++) {
      const x = i * tw + (r % 2 ? tw / 2 : 0)
      const y = r * th
      const jit = Math.round(Math.random() * 8)
      const g = ctx.createLinearGradient(0, y, 0, y + th)
      g.addColorStop(0, '#ffffff')
      g.addColorStop(0.55, `rgb(${244 + Math.min(11, jit)},${247 + Math.min(8, jit)},252)`)
      g.addColorStop(1, '#dce4ee')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.roundRect(x + 1.5, y + 1.5, tw - 3, th - 3, 3)
      ctx.fill()
    }
  }
  return finishTex(c)
}

/** Jet-black twill carbon weave used on the rotating coin band. */
export function makeWeaveTexture(): THREE.CanvasTexture {
  const W = 512
  const H = 128
  const s = 16
  const [c, ctx] = makeCanvas(W, H)
  ctx.fillStyle = '#050507'
  ctx.fillRect(0, 0, W, H)
  for (let y = 0; y < H / s; y++) {
    for (let x = 0; x < W / s; x++) {
      const horiz = (x + y) % 4 < 2
      const g = horiz
        ? ctx.createLinearGradient(0, y * s, 0, y * s + s)
        : ctx.createLinearGradient(x * s, 0, x * s + s, 0)
      g.addColorStop(0, '#0c0d10')
      g.addColorStop(0.5, '#262930')
      g.addColorStop(1, '#060608')
      ctx.fillStyle = g
      ctx.fillRect(x * s + 1, y * s + 1, s - 2, s - 2)
    }
  }
  return finishTex(c)
}

export type CoinKind = 'tether' | 'infinity' | 'apple' | 'btc' | 'eth'

function drawApple(size: number): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(size, size)
  const cx = size / 2
  const cy = size / 2 + 8
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(cx - 19, cy, 40, 0, TAU)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(cx + 19, cy, 40, 0, TAU)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(cx, cy + 22, 44, 30, 0, 0, TAU)
  ctx.fill()

  ctx.globalCompositeOperation = 'destination-out'
  ctx.beginPath()
  ctx.arc(cx + 64, cy - 6, 22, 0, TAU)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(cx, cy - 42, 13, 0, TAU)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(cx - 14, cy + 54, 10, 8, 0, 0, TAU)
  ctx.ellipse(cx + 14, cy + 54, 10, 8, 0, 0, TAU)
  ctx.fill()

  ctx.globalCompositeOperation = 'source-over'
  ctx.beginPath()
  ctx.ellipse(cx + 10, cy - 60, 9, 20, 0.7, 0, TAU)
  ctx.fill()
  return c
}

const coinCache = new Map<CoinKind, THREE.CanvasTexture>()

export function makeCoinTexture(kind: CoinKind): THREE.CanvasTexture {
  const cached = coinCache.get(kind)
  if (cached) return cached

  const S = 256
  const [c, ctx] = makeCanvas(S, S)
  const cx = S / 2
  const cy = S / 2
  const bg = ctx.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, S / 2)
  bg.addColorStop(0, '#141820')
  bg.addColorStop(0.6, '#090a0d')
  bg.addColorStop(1, '#040406')
  ctx.fillStyle = bg
  ctx.beginPath()
  ctx.arc(cx, cy, S / 2, 0, TAU)
  ctx.fill()

  ctx.shadowColor = BLUE
  ctx.shadowBlur = 14
  ctx.strokeStyle = BLUE
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.arc(cx, cy, S / 2 - 12, 0, TAU)
  ctx.stroke()

  ctx.fillStyle = '#ffffff'
  ctx.strokeStyle = '#ffffff'
  ctx.shadowColor = BLUE
  ctx.shadowBlur = 16
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  switch (kind) {
    case 'tether': {
      ctx.fillRect(cx - 52, cy - 62, 104, 26)
      ctx.fillRect(cx - 14, cy - 62, 28, 128)
      ctx.lineWidth = 12
      ctx.beginPath()
      ctx.ellipse(cx, cy - 8, 58, 16, 0, 0, TAU)
      ctx.stroke()
      break
    }
    case 'infinity': {
      ctx.lineWidth = 15
      ctx.lineCap = 'round'
      ctx.beginPath()
      const a = 74
      for (let i = 0; i <= 200; i++) {
        const t = (i / 200) * TAU
        const d = 1 + Math.sin(t) ** 2
        const x = cx + (a * Math.cos(t)) / d
        const y = cy + (a * Math.sin(t) * Math.cos(t)) / d
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      break
    }
    case 'btc': {
      ctx.font = 'bold 150px Arial, sans-serif'
      ctx.fillText('\u20BF', cx, cy + 6)
      break
    }
    case 'eth': {
      ctx.beginPath()
      ctx.moveTo(cx, cy - 74)
      ctx.lineTo(cx + 44, cy + 2)
      ctx.lineTo(cx, cy + 24)
      ctx.lineTo(cx - 44, cy + 2)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(cx, cy + 36)
      ctx.lineTo(cx + 44, cy + 12)
      ctx.lineTo(cx, cy + 76)
      ctx.lineTo(cx - 44, cy + 12)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'apple': {
      ctx.drawImage(drawApple(S), 0, 0)
      break
    }
  }

  const tex = finishTex(c)
  coinCache.set(kind, tex)
  return tex
}
