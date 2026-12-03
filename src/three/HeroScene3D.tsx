import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { LOGO_POLY, offsetPolygon, type V2 } from '../lib/logoShape'
import { prefersReducedMotion } from '../lib/spring'
import { heroScroll, mouse } from '../lib/store'
import { makeCoinTexture, makeScaleTexture, makeWeaveTexture, type CoinKind } from './textures'

const TAU = Math.PI * 2
const damp = THREE.MathUtils.damp

const COIN_RIM = new THREE.Color(0.22, 1.15, 1.85)

function buildCoin(kind: CoinKind, radius = 0.34, thickness = 0.1): THREE.Group {
  const tex = makeCoinTexture(kind)
  const g = new THREE.Group()

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, thickness, 64),
    new THREE.MeshStandardMaterial({ color: '#08080a', metalness: 0.5, roughness: 0.25 }),
  )
  body.rotation.x = Math.PI / 2
  g.add(body)

  const front = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 0.9, 64),
    new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.0, 1.0, 1.0), toneMapped: false }),
  )
  front.position.z = thickness / 2 + 0.002
  g.add(front)

  const back = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 0.9, 64),
    new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(0.9, 0.9, 0.9), toneMapped: false }),
  )
  back.position.z = -thickness / 2 - 0.002
  back.rotation.y = Math.PI
  g.add(back)

  const bezel = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.95, 0.024, 12, 72),
    new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0.12, roughness: 0.15, clearcoat: 1 }),
  )
  bezel.position.z = thickness / 2
  g.add(bezel)

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.9, 0.007, 8, 72),
    new THREE.MeshBasicMaterial({ color: COIN_RIM, toneMapped: false }),
  )
  rim.position.z = thickness / 2 + 0.01
  g.add(rim)

  return g
}

function buildVortexLogo(): THREE.Group {
  const DEPTH = 0.6
  const FRAMES: [number, number][] = [
    [0, 0.085],
    [0.11, 0.165],
    [0.19, 0.235],
    [0.26, 0.295],
  ]
  const RECESS = 0.09
  const toV2 = (p: V2) => new THREE.Vector2(p[0], p[1])

  function frameGeometry(outer: V2[], inner: V2[], depth: number) {
    const shape = new THREE.Shape(outer.map(toV2))
    shape.holes.push(new THREE.Path(inner.slice().reverse().map(toV2)))
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 1,
    })
    geo.computeVertexNormals()
    return geo
  }

  function closedEdgeTube(poly: V2[], z: number, r: number) {
    const path = new THREE.CurvePath<THREE.Vector3>()
    const n = poly.length
    for (let k = 0; k < n; k++) {
      const a = poly[k]
      const b = poly[(k + 1) % n]
      path.add(new THREE.LineCurve3(new THREE.Vector3(a[0], a[1], z), new THREE.Vector3(b[0], b[1], z)))
    }
    return new THREE.TubeGeometry(path, n * 8, r, 8, true)
  }

  const NEON_BLUE = new THREE.Color(0.22, 1.35, 2.05)
  const NEON_BLUE_SOFT = new THREE.Color(0.18, 0.95, 1.55)

  const group = new THREE.Group()
  group.position.z = DEPTH / 2

  const frameConfigs = [
    { color: '#ffffff', metalness: 0.12, roughness: 0.12 },
    { color: '#0a0a0c', metalness: 0.45, roughness: 0.18 },
    { color: '#f8fafc', metalness: 0.14, roughness: 0.14 },
    { color: '#08080a', metalness: 0.5, roughness: 0.2 },
  ]

  FRAMES.forEach(([a, b], i) => {
    const g = frameGeometry(offsetPolygon(LOGO_POLY, a), offsetPolygon(LOGO_POLY, b), DEPTH - i * RECESS)
    const cfg = frameConfigs[i]
    const mesh = new THREE.Mesh(
      g,
      new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        metalness: cfg.metalness,
        roughness: cfg.roughness,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.1,
      }),
    )
    mesh.position.z = -DEPTH
    group.add(mesh)
  })

  const plateShape = new THREE.Shape(offsetPolygon(LOGO_POLY, 0.28).map(toV2))
  const plateMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(plateShape, { depth: 0.04, bevelEnabled: false }),
    new THREE.MeshStandardMaterial({ color: '#060608', metalness: 0.4, roughness: 0.35 }),
  )
  plateMesh.position.z = -DEPTH - 0.01
  group.add(plateMesh)

  const outline = offsetPolygon(LOGO_POLY, -0.004)
  group.add(
    new THREE.Mesh(
      closedEdgeTube(outline, 0.014, 0.022),
      new THREE.MeshBasicMaterial({ color: NEON_BLUE, toneMapped: false }),
    ),
  )
  group.add(
    new THREE.Mesh(
      closedEdgeTube(outline, -DEPTH - 0.014, 0.026),
      new THREE.MeshBasicMaterial({ color: NEON_BLUE, toneMapped: false }),
    ),
  )
  group.add(
    new THREE.Mesh(
      closedEdgeTube(offsetPolygon(LOGO_POLY, 0.1), -RECESS + 0.005, 0.012),
      new THREE.MeshBasicMaterial({ color: NEON_BLUE_SOFT, toneMapped: false, transparent: true, opacity: 0.85 }),
    ),
  )
  group.add(
    new THREE.Mesh(
      closedEdgeTube(offsetPolygon(LOGO_POLY, 0.18), -RECESS * 2 + 0.005, 0.01),
      new THREE.MeshBasicMaterial({ color: NEON_BLUE_SOFT, toneMapped: false, transparent: true, opacity: 0.65 }),
    ),
  )

  return group
}

function buildNeonFx(): THREE.Group {
  type P = [number, number, number]
  const STROKES: P[][] = [
    [
      [-0.74, -0.74, 0], [-0.6, -0.66, 0.02], [-0.48, -0.42, 0.04], [-0.38, -0.06, 0.05],
      [-0.28, 0.28, 0.05], [-0.16, 0.52, 0.04], [-0.02, 0.62, 0.02], [0.06, 0.56, 0],
      [0.0, 0.46, 0], [-0.14, 0.38, 0.02], [-0.3, 0.14, 0.04], [-0.42, -0.2, 0.04],
      [-0.5, -0.5, 0.02], [-0.6, -0.72, 0], [-0.74, -0.8, 0],
    ],
    [
      [-0.62, 0.06, 0.06], [-0.4, 0.08, 0.07], [-0.16, 0.12, 0.07], [-0.02, 0.16, 0.06],
    ],
    [
      [-0.04, 0.16, 0.06], [0.06, 0.24, 0.06], [0.16, 0.12, 0.07], [0.3, -0.14, 0.08],
      [0.42, -0.32, 0.07], [0.54, -0.3, 0.06], [0.6, -0.22, 0.05],
    ],
    [
      [0.56, 0.24, 0.06], [0.4, 0.1, 0.07], [0.24, -0.04, 0.08],
      [0.1, -0.22, 0.08], [-0.04, -0.36, 0.07], [-0.12, -0.3, 0.06],
    ],
  ]

  const CORE = new THREE.Color(0.85, 1.55, 2.15)
  const group = new THREE.Group()

  STROKES.forEach((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal')
    const sub = new THREE.Group()

    sub.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 160, 0.056, 12, false),
        new THREE.MeshPhysicalMaterial({
          color: '#08111e',
          transparent: true,
          opacity: 0.9,
          roughness: 0.12,
          metalness: 0.4,
          clearcoat: 1,
          emissive: new THREE.Color('#0ea5e9'),
          emissiveIntensity: 0.35,
        }),
      ),
    )

    sub.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 160, 0.026, 10, false),
        new THREE.MeshBasicMaterial({ color: CORE, toneMapped: false }),
      ),
    )

    group.add(sub)
  })

  return group
}

function buildLeds({
  radius,
  y,
  count,
  size,
  color,
  skip = 0,
}: {
  radius: number
  y: number
  count: number
  size: [number, number, number]
  color: THREE.Color
  skip?: number
}): THREE.InstancedMesh {
  const visible: number[] = []
  for (let i = 0; i < count; i++) {
    if (!skip || i % skip !== 0) visible.push(i)
  }
  const inst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(size[0], size[1], size[2]),
    new THREE.MeshBasicMaterial({ color, toneMapped: false }),
    visible.length,
  )
  const o = new THREE.Object3D()
  visible.forEach((i, k) => {
    const a = (i / count) * TAU
    o.position.set(Math.sin(a) * radius, y, Math.cos(a) * radius)
    o.rotation.set(0, a, 0)
    o.updateMatrix()
    inst.setMatrixAt(k, o.matrix)
  })
  inst.instanceMatrix.needsUpdate = true
  return inst
}

function makeGlossWhiteMat(color = '#ffffff', roughness = 0.14) {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.12,
    roughness,
    clearcoat: 1,
    envMapIntensity: 1.0,
  })
}

function buildPedestal() {
  const Y0 = -0.88
  const COINS: CoinKind[] = ['infinity', 'apple', 'btc', 'eth', 'tether', 'infinity', 'apple', 'btc', 'eth', 'tether']
  const LED_WHITE = new THREE.Color(1.2, 1.25, 1.3)
  const LED_BLUE = new THREE.Color(0.22, 1.25, 1.95)
  const RING_BLUE = new THREE.Color(0.22, 1.25, 1.95)

  const scaleTex = makeScaleTexture()
  scaleTex.repeat.set(3, 3.2)

  const weaveTex = makeWeaveTexture()
  weaveTex.repeat.set(12, 3.5)

  const group = new THREE.Group()

  // Crisp White Lower Pedestal Body
  const lowerBody = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 2.8, 6, 160, 1, true),
    new THREE.MeshPhysicalMaterial({
      map: scaleTex,
      bumpMap: scaleTex,
      bumpScale: 0.85,
      color: '#ffffff',
      metalness: 0.04,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      envMapIntensity: 0.35,
      emissive: new THREE.Color('#eef3f9'),
      emissiveIntensity: 0.42,
    }),
  )
  lowerBody.position.set(0, Y0 - 1.15 - 3, 0)
  group.add(lowerBody)

  const lowerCapRing = new THREE.Mesh(
    new THREE.RingGeometry(2.3, 2.8, 160),
    new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      metalness: 0.05,
      roughness: 0.18,
      clearcoat: 1,
      envMapIntensity: 0.4,
      emissive: new THREE.Color('#f1f5f9'),
      emissiveIntensity: 0.38,
    }),
  )
  lowerCapRing.position.set(0, Y0 - 1.15, 0)
  lowerCapRing.rotation.x = -Math.PI / 2
  group.add(lowerCapRing)

  const lowerTorus = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.035, 12, 200), makeGlossWhiteMat('#ffffff', 0.12))
  lowerTorus.position.set(0, Y0 - 1.15, 0)
  lowerTorus.rotation.x = Math.PI / 2
  group.add(lowerTorus)

  group.add(buildLeds({ radius: 2.81, y: Y0 - 1.2, count: 90, size: [0.1, 0.02, 0.02], color: LED_BLUE, skip: 3 }))

  // Groove
  const groove = new THREE.Mesh(
    new THREE.CylinderGeometry(2.36, 2.36, 0.22, 128, 1, true),
    new THREE.MeshStandardMaterial({ color: '#060608', metalness: 0.5, roughness: 0.4 }),
  )
  groove.position.set(0, Y0 - 1.05, 0)
  group.add(groove)

  group.add(buildLeds({ radius: 2.38, y: Y0 - 1.06, count: 48, size: [0.16, 0.035, 0.03], color: LED_BLUE, skip: 2 }))

  // Rotating Black Carbon Coin Band
  const ringGroup = new THREE.Group()
  const bandCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 0.95, 160, 1, true),
    new THREE.MeshStandardMaterial({
      map: weaveTex,
      bumpMap: weaveTex,
      bumpScale: 1.8,
      color: '#ffffff',
      metalness: 0.55,
      roughness: 0.3,
      envMapIntensity: 0.9,
    }),
  )
  bandCyl.position.set(0, Y0 - 0.475, 0)
  ringGroup.add(bandCyl)

  const bandBottomTorus = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.035, 12, 200), makeGlossWhiteMat('#ffffff', 0.14))
  bandBottomTorus.position.set(0, Y0 - 0.95, 0)
  bandBottomTorus.rotation.x = Math.PI / 2
  ringGroup.add(bandBottomTorus)

  const bandTopTorus = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.055, 14, 200), makeGlossWhiteMat('#ffffff', 0.12))
  bandTopTorus.position.set(0, Y0, 0)
  bandTopTorus.rotation.x = Math.PI / 2
  ringGroup.add(bandTopTorus)

  ringGroup.add(buildLeds({ radius: 2.53, y: Y0 + 0.045, count: 72, size: [0.13, 0.025, 0.025], color: LED_WHITE, skip: 4 }))
  ringGroup.add(buildLeds({ radius: 2.53, y: Y0 + 0.045, count: 18, size: [0.13, 0.026, 0.026], color: LED_BLUE, skip: 0 }))

  COINS.forEach((kind, i) => {
    const a = (i / COINS.length) * TAU
    const coinWrap = new THREE.Group()
    coinWrap.position.set(Math.sin(a) * 2.58, Y0 - 0.48, Math.cos(a) * 2.58)
    coinWrap.rotation.y = a
    coinWrap.add(buildCoin(kind))
    ringGroup.add(coinWrap)
  })

  group.add(ringGroup)

  // Top Cap
  const topCap = new THREE.Mesh(
    new THREE.CircleGeometry(2.5, 160),
    new THREE.MeshStandardMaterial({ color: '#070709', metalness: 0.45, roughness: 0.3, envMapIntensity: 0.6 }),
  )
  topCap.position.set(0, Y0, 0)
  topCap.rotation.x = -Math.PI / 2
  group.add(topCap)

  const innerNeonRing = new THREE.Mesh(
    new THREE.RingGeometry(1.22, 1.27, 160),
    new THREE.MeshBasicMaterial({ color: RING_BLUE, toneMapped: false }),
  )
  innerNeonRing.position.set(0, Y0 + 0.006, 0)
  innerNeonRing.rotation.x = -Math.PI / 2
  group.add(innerNeonRing)

  const midWhiteRing = new THREE.Mesh(
    new THREE.RingGeometry(1.9, 1.92, 160),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 }),
  )
  midWhiteRing.position.set(0, Y0 + 0.006, 0)
  midWhiteRing.rotation.x = -Math.PI / 2
  group.add(midWhiteRing)

  const outerWhiteRing = new THREE.Mesh(
    new THREE.RingGeometry(2.3, 2.45, 160),
    new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0.12, roughness: 0.16, clearcoat: 1 }),
  )
  outerWhiteRing.position.set(0, Y0 + 0.004, 0)
  outerWhiteRing.rotation.x = -Math.PI / 2
  group.add(outerWhiteRing)

  return { group, ringGroup }
}

function buildSparkles({
  count = 45,
  scale = [7.5, 6, 4] as [number, number, number],
  position = [0, 1, 0] as [number, number, number],
  size = 1.8,
  speed = 0.25,
  opacity = 0.35,
  color = '#0ea5e9',
}) {
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const speeds = new Float32Array(count)
  const noises = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * scale[0]
    positions[i * 3 + 1] = (Math.random() - 0.5) * scale[1]
    positions[i * 3 + 2] = (Math.random() - 0.5) * scale[2]
    sizes[i] = size * (0.65 + Math.random() * 0.7)
    speeds[i] = speed * (0.6 + Math.random() * 0.8)
    noises[i * 3 + 0] = Math.random() * 100
    noises[i * 3 + 1] = Math.random() * 100
    noises[i * 3 + 2] = Math.random() * 100
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1))
  geo.setAttribute('aNoise', new THREE.BufferAttribute(noises, 3))

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      attribute float aSize;
      attribute float aSpeed;
      attribute vec3 aNoise;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vPulse;
      void main() {
        vec3 pos = position;
        pos.x += sin(uTime * aSpeed + aNoise.x) * 0.18;
        pos.y += cos(uTime * aSpeed * 1.1 + aNoise.y) * 0.22;
        pos.z += sin(uTime * aSpeed * 0.9 + aNoise.z) * 0.18;
        vPulse = 0.65 + 0.35 * sin(uTime * aSpeed * 3.0 + aNoise.x);
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aSize * uPixelRatio * (22.0 / max(0.1, -mvPosition.z));
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vPulse;
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        float strength = max(0.0, 0.055 / max(d, 0.001) - 0.11);
        float alpha = clamp(strength, 0.0, 1.0) * uOpacity * vPulse;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  })

  const points = new THREE.Points(geo, mat)
  points.position.set(position[0], position[1], position[2])
  return { points, material: mat }
}

const easeExpoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
const easePower3Out = (t: number) => 1 - Math.pow(1 - t, 3)
const easeBackOut22 = (t: number) => {
  const s = 2.2
  const u = t - 1
  return u * u * ((s + 1) * u + s) + 1
}

export function HeroScene3D({
  ready,
  active = true,
  heroRef,
}: {
  ready: boolean
  active?: boolean
  heroRef: RefObject<HTMLElement | null>
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const playIntroRef = useRef<(() => void) | null>(null)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      })
    } catch {
      return
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.NoToneMapping
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    scene.background = null

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80)
    camera.position.set(0, 1.2, 14)
    camera.lookAt(0, 0.4, 0)

    // Procedural Studio HDRI Environment
    const envScene = new THREE.Scene()
    envScene.background = new THREE.Color('#030712')

    const addLightformer = ({
      form = 'rect',
      intensity = 1,
      color = '#ffffff',
      position = [0, 0, 0] as [number, number, number],
      rotation = [0, 0, 0] as [number, number, number],
      scale = [1, 1, 1] as [number, number, number] | number,
    }) => {
      const geo = form === 'ring' ? new THREE.RingGeometry(0.5, 1, 64) : new THREE.PlaneGeometry(1, 1)
      const col = new THREE.Color(color).multiplyScalar(intensity)
      const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, toneMapped: false })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(position[0], position[1], position[2])
      mesh.rotation.set(rotation[0], rotation[1], rotation[2])
      if (typeof scale === 'number') mesh.scale.set(scale, scale, 1)
      else mesh.scale.set(scale[0], scale[1], scale[2])
      envScene.add(mesh)
    }

    addLightformer({ form: 'rect', intensity: 2.4, color: '#ffffff', position: [0, 8, 2], rotation: [Math.PI / 2, 0, 0], scale: [12, 3, 1] })
    addLightformer({ form: 'rect', intensity: 1.8, color: '#e0f2fe', position: [-7, 1, 3], rotation: [0, Math.PI / 2, 0], scale: [2, 9, 1] })
    addLightformer({ form: 'rect', intensity: 3.4, color: '#38bdf8', position: [7, 1, 1], rotation: [0, -Math.PI / 2, 0], scale: [3, 10, 1] })
    addLightformer({ form: 'rect', intensity: 1.4, color: '#38bdf8', position: [2, -3, 6], scale: [6, 1, 1] })
    addLightformer({ form: 'ring', intensity: 2.0, color: '#7dd3fc', position: [4, 2, 6], scale: 2.5 })
    addLightformer({ form: 'rect', intensity: 1.2, color: '#f0f9ff', position: [0, 2, -8], scale: [10, 2, 1] })

    const pmrem = new THREE.PMREMGenerator(renderer)
    pmrem.compileEquirectangularShader()
    const envRT = pmrem.fromScene(envScene, 0, 0.1, 100)
    scene.environment = envRT.texture
    pmrem.dispose()

    // Rig
    const root = new THREE.Group()
    scene.add(root)

    root.add(new THREE.AmbientLight('#ffffff', 0.12))

    const spot = new THREE.SpotLight('#ffffff', 45, 0, 0.55, 1, 2)
    spot.position.set(1, 9, 5)
    root.add(spot)

    const dirLight = new THREE.DirectionalLight('#e0f2fe', 0.45)
    dirLight.position.set(-6, 3, 6)
    root.add(dirLight)

    const blueLight = new THREE.PointLight('#38bdf8', 22, 12, 2)
    blueLight.position.set(4.2, 1.8, 1.5)
    root.add(blueLight)

    const fillBlue = new THREE.PointLight('#38bdf8', 5, 8, 2)
    fillBlue.position.set(-3.5, -1.5, 3)
    root.add(fillBlue)

    const pedestalWrap = new THREE.Group()
    pedestalWrap.position.set(0, -8, 0)
    const { group: pedestalMeshGroup, ringGroup: coinRingGroup } = buildPedestal()
    pedestalWrap.add(pedestalMeshGroup)
    root.add(pedestalWrap)

    const logoAnchor = new THREE.Group()
    logoAnchor.position.set(0, 0.95, 0)
    root.add(logoAnchor)

    const logoIntro = new THREE.Group()
    logoIntro.scale.setScalar(0.001)
    logoIntro.rotation.y = -Math.PI * 2.2
    logoAnchor.add(logoIntro)

    const logoMouse = new THREE.Group()
    logoIntro.add(logoMouse)

    const floatGroup = new THREE.Group()
    logoMouse.add(floatGroup)

    const vortexWrap = new THREE.Group()
    vortexWrap.rotation.set(0.04, -0.42, 0.02)
    vortexWrap.scale.setScalar(0.7)
    vortexWrap.add(buildVortexLogo())
    floatGroup.add(vortexWrap)

    const fxWrap = new THREE.Group()
    fxWrap.position.set(1.3, 0.02, 0.75)
    fxWrap.rotation.set(0.05, -0.32, -0.06)
    fxWrap.scale.setScalar(0.001)
    fxWrap.add(buildNeonFx())
    const fxLight = new THREE.PointLight('#38bdf8', 6, 4, 2)
    fxLight.position.set(0, 0, 0.4)
    fxWrap.add(fxLight)
    floatGroup.add(fxWrap)

    const sparkles = buildSparkles({})
    root.add(sparkles.points)

    // 4x MSAA + 2-scale Separable Gaussian HDR Bloom + ACES Filmic Compositor (zero light bleed)
    const canHalfFloat = !!(
      renderer.extensions.get('EXT_color_buffer_half_float') ||
      renderer.extensions.get('EXT_color_buffer_float')
    )
    const rtType = canHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType
    const maxSamples = Math.min(4, renderer.capabilities.maxSamples || 0)

    const rtOpts: THREE.RenderTargetOptions = {
      type: rtType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
    }
    const sceneRT = new THREE.WebGLRenderTarget(2, 2, {
      type: rtType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      samples: maxSamples,
    })
    const bloomNearA = new THREE.WebGLRenderTarget(2, 2, rtOpts)
    const bloomNearB = new THREE.WebGLRenderTarget(2, 2, rtOpts)
    const bloomWideA = new THREE.WebGLRenderTarget(2, 2, rtOpts)
    const bloomWideB = new THREE.WebGLRenderTarget(2, 2, rtOpts)

    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1)
    const quadGeo = new THREE.PlaneGeometry(2, 2)
    const fsVert = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `

    const brightMat = new THREE.ShaderMaterial({
      uniforms: { tInput: { value: sceneRT.texture } },
      vertexShader: fsVert,
      fragmentShader: `
        uniform sampler2D tInput;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(tInput, vUv);
          vec3 rgb = max(c.rgb, vec3(0.0));
          float lum = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
          float w = smoothstep(0.8, 1.1, lum);
          gl_FragColor = vec4(rgb * w, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    })

    const blurMat = new THREE.ShaderMaterial({
      uniforms: {
        tInput: { value: null as THREE.Texture | null },
        uDir: { value: new THREE.Vector2(1, 0) },
      },
      vertexShader: fsVert,
      fragmentShader: `
        uniform sampler2D tInput;
        uniform vec2 uDir;
        varying vec2 vUv;
        void main() {
          vec3 sum = texture2D(tInput, vUv).rgb * 0.227027;
          vec2 off1 = uDir * 1.384615;
          vec2 off2 = uDir * 3.230769;
          sum += texture2D(tInput, vUv + off1).rgb * 0.316216;
          sum += texture2D(tInput, vUv - off1).rgb * 0.316216;
          sum += texture2D(tInput, vUv + off2).rgb * 0.070270;
          sum += texture2D(tInput, vUv - off2).rgb * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    })

    const compositeMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: sceneRT.texture },
        tBloomNear: { value: bloomNearA.texture },
        tBloomWide: { value: bloomWideA.texture },
      },
      vertexShader: fsVert,
      fragmentShader: `
        uniform sampler2D tScene;
        uniform sampler2D tBloomNear;
        uniform sampler2D tBloomWide;
        varying vec2 vUv;

        vec3 acesFilmic(vec3 x) {
          const float a = 2.51;
          const float b = 0.03;
          const float c = 2.43;
          const float d = 0.59;
          const float e = 0.14;
          return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
        }

        vec3 linearToSRGB(vec3 c) {
          return mix(
            c * 12.92,
            1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055,
            step(vec3(0.0031308), c)
          );
        }

        void main() {
          vec4 base = texture2D(tScene, vUv);
          float a = clamp(base.a, 0.0, 1.0);
          if (a < 0.001) {
            gl_FragColor = vec4(0.0);
            return;
          }
          vec3 bNear = max(texture2D(tBloomNear, vUv).rgb, vec3(0.0));
          vec3 bWide = max(texture2D(tBloomWide, vUv).rgb, vec3(0.0));
          vec3 bloom = (bNear * 0.22 + bWide * 0.14);

          vec3 straightObj = max(base.rgb, vec3(0.0)) / a;
          vec3 objMapped = linearToSRGB(acesFilmic(straightObj + bloom)) * a;
          gl_FragColor = vec4(objMapped, a);
        }
      `,
      depthTest: false,
      depthWrite: false,
      transparent: false,
    })
    compositeMat.blending = THREE.NoBlending

    const fsMesh = new THREE.Mesh(quadGeo, brightMat)
    fsMesh.frustumCulled = false
    const fsScene = new THREE.Scene()
    fsScene.add(fsMesh)

    const renderQuad = (mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null, clear = false) => {
      fsMesh.material = mat
      renderer.setRenderTarget(target)
      if (clear) renderer.clear()
      renderer.render(fsScene, quadCam)
    }

    let baseX = 0
    let baseY = 0
    let baseScale = 1
    let nearW = 2
    let nearH = 2
    let wideW = 2
    let wideH = 2

    const updateViewportLayout = () => {
      const rect = stage.getBoundingClientRect()
      if (rect.width < 10 || rect.height < 10) return
      const w = Math.max(1, rect.width)
      const h = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      const pw = Math.max(2, Math.round(w * dpr))
      const ph = Math.max(2, Math.round(h * dpr))

      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, false)
      sceneRT.setSize(pw, ph)

      nearW = Math.max(2, Math.round(pw * 0.5))
      nearH = Math.max(2, Math.round(ph * 0.5))
      wideW = Math.max(2, Math.round(pw * 0.2))
      wideH = Math.max(2, Math.round(ph * 0.2))

      bloomNearA.setSize(nearW, nearH)
      bloomNearB.setSize(nearW, nearH)
      bloomWideA.setSize(wideW, wideH)
      bloomWideB.setSize(wideW, wideH)

      camera.aspect = w / h
      camera.updateProjectionMatrix()
      sparkles.material.uniforms.uPixelRatio.value = dpr

      const dist = camera.position.length()
      const vHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * dist
      const vWidth = vHeight * camera.aspect
      const vw = window.innerWidth
      const isPhone = vw < 640
      const isMobileFlow = vw < 1024

      if (isPhone) {
        baseX = 0
        baseY = -0.3
        baseScale = Math.min(1.14, vWidth / 6.25)
      } else if (isMobileFlow) {
        baseX = 0
        baseY = -0.26
        baseScale = Math.min(1.06, vWidth / 6.35)
      } else {
        baseX = vWidth * 0.02
        baseY = -0.15
        baseScale = 0.9
      }
    }

    updateViewportLayout()
    root.position.set(baseX, baseY, 0)
    root.scale.setScalar(baseScale)

    const ro = new ResizeObserver(updateViewportLayout)
    ro.observe(stage)

    let inViewport = true
    const updateScroll = () => {
      const heroEl = heroRef.current
      if (!heroEl) return
      const rect = heroEl.getBoundingClientRect()
      const h = Math.max(1, rect.height)
      heroScroll.progress = Math.min(1, Math.max(0, -rect.top / h))
      inViewport = rect.bottom > 0
    }
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()

    // Intro animation runner
    let introPlayed = false
    let introRaf = 0
    playIntroRef.current = () => {
      if (introPlayed) return
      introPlayed = true

      if (prefersReducedMotion()) {
        pedestalWrap.position.y = 0
        logoIntro.scale.setScalar(1)
        logoIntro.rotation.y = 0
        fxWrap.scale.setScalar(1)
        blueLight.intensity = 22
        return
      }

      const t0 = performance.now()
      const startRotY = -Math.PI * 2.2

      const stepIntro = (now: number) => {
        const sec = (now - t0) / 1000
        const pPed = Math.min(1, Math.max(0, sec / 2.6))
        pedestalWrap.position.y = -8 * (1 - easeExpoOut(pPed))

        if (sec >= 0.45) {
          const pScale = Math.min(1, (sec - 0.45) / 2.0)
          logoIntro.scale.setScalar(0.001 + (1 - 0.001) * easeExpoOut(pScale))
          const pRot = Math.min(1, (sec - 0.45) / 2.8)
          logoIntro.rotation.y = startRotY * (1 - easeExpoOut(pRot))
        }

        if (sec >= 0.6) {
          const pLight = Math.min(1, (sec - 0.6) / 2.4)
          blueLight.intensity = 70 + (22 - 70) * easePower3Out(pLight)
        }

        if (sec >= 1.5) {
          const pFx = Math.min(1, (sec - 1.5) / 1.3)
          fxWrap.scale.setScalar(Math.max(0.001, 0.001 + (1 - 0.001) * easeBackOut22(pFx)))
        }

        if (sec < 3.3) {
          introRaf = requestAnimationFrame(stepIntro)
        } else {
          pedestalWrap.position.y = 0
          logoIntro.scale.setScalar(1)
          logoIntro.rotation.y = 0
          fxWrap.scale.setScalar(1)
          blueLight.intensity = 22
        }
      }
      introRaf = requestAnimationFrame(stepIntro)
    }

    let mainRaf = 0
    const clock = new THREE.Clock()
    const floatOffset = Math.random() * 10000

    const animate = () => {
      mainRaf = requestAnimationFrame(animate)
      if (!activeRef.current || !inViewport) return

      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime

      if (!prefersReducedMotion()) {
        coinRingGroup.rotation.y += dt * 0.07
        const ft = floatOffset + elapsed * 1.4
        floatGroup.rotation.x = (Math.cos(ft / 4) / 8) * 0.12
        floatGroup.rotation.y = (Math.sin(ft / 4) / 8) * 0.12
        floatGroup.rotation.z = (Math.sin(ft / 4) / 20) * 0.12
        const rawY = Math.sin(ft / 4) / 10
        floatGroup.position.y = THREE.MathUtils.mapLinear(rawY, -0.1, 0.1, -0.06, 0.08) * 0.35
        sparkles.material.uniforms.uTime.value = elapsed
      }

      const p = heroScroll.progress
      const mobile = window.innerWidth < 1024
      logoMouse.rotation.y = damp(logoMouse.rotation.y, mouse.x * 0.22 + p * (mobile ? 0.9 : 1.8), 3.5, dt)
      logoMouse.rotation.x = damp(logoMouse.rotation.x, -mouse.y * 0.08 + p * 0.3, 3.5, dt)

      root.position.x = damp(root.position.x, baseX, 6, dt)
      root.position.y = damp(root.position.y, baseY + p * (mobile ? 0.45 : 2.2), 6, dt)
      const s = damp(root.scale.x, baseScale * (1 - p * (mobile ? 0.06 : 0.15)), 6, dt)
      root.scale.setScalar(s)

      camera.position.x = damp(camera.position.x, mouse.x * 0.45, 2.5, dt)
      camera.position.y = damp(camera.position.y, 1.2 + mouse.y * 0.3, 2.5, dt)
      camera.lookAt(0, 0.4, 0)

      renderer.setRenderTarget(sceneRT)
      renderer.setClearColor(0x000000, 0)
      renderer.clear()
      renderer.render(scene, camera)

      renderQuad(brightMat, bloomNearA, false)

      blurMat.uniforms.tInput.value = bloomNearA.texture
      blurMat.uniforms.uDir.value.set(1 / nearW, 0)
      renderQuad(blurMat, bloomNearB, false)

      blurMat.uniforms.tInput.value = bloomNearB.texture
      blurMat.uniforms.uDir.value.set(0, 1 / nearH)
      renderQuad(blurMat, bloomNearA, false)

      blurMat.uniforms.tInput.value = bloomNearA.texture
      blurMat.uniforms.uDir.value.set(1.5 / wideW, 0)
      renderQuad(blurMat, bloomWideB, false)

      blurMat.uniforms.tInput.value = bloomWideB.texture
      blurMat.uniforms.uDir.value.set(0, 1.5 / wideH)
      renderQuad(blurMat, bloomWideA, false)

      renderer.setClearColor(0x000000, 0)
      renderQuad(compositeMat, null, true)
    }

    mainRaf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(mainRaf)
      cancelAnimationFrame(introRaf)
      ro.disconnect()
      window.removeEventListener('scroll', updateScroll)
      sceneRT.dispose()
      bloomNearA.dispose()
      bloomNearB.dispose()
      bloomWideA.dispose()
      bloomWideB.dispose()
      envRT.dispose()
      renderer.dispose()
    }
  }, [heroRef])

  useEffect(() => {
    if (ready) {
      playIntroRef.current?.()
    }
  }, [ready])

  return (
    <div
      ref={stageRef}
      className="pointer-events-none relative z-[2] mx-auto h-[25.5rem] w-full mask-[linear-gradient(to_bottom,#000_86%,transparent_100%)] sm:h-[29rem] lg:absolute lg:inset-0 lg:h-full lg:mask-none"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  )
}
