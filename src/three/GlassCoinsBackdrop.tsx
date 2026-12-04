import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/spring'
import { mouse } from '../lib/store'

const TAU = Math.PI * 2
const damp = THREE.MathUtils.damp

/**
 * Builds a smooth molded crystal-glass coin profile via LatheGeometry:
 * recessed medallion faces + raised lip + rounded bullnose glass edge.
 */
function createSculptedCoinGeometry(radius = 1.0): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = []
  const innerR = radius * 0.66
  const lipInnerR = radius * 0.76
  const lipOuterR = radius * 0.87
  const recessHalf = radius * 0.075
  const lipHalf = radius * 0.135
  const edgeR = radius - lipOuterR

  pts.push(new THREE.Vector2(0, -recessHalf))
  pts.push(new THREE.Vector2(innerR, -recessHalf))
  pts.push(new THREE.Vector2(lipInnerR, -lipHalf))
  pts.push(new THREE.Vector2(lipOuterR, -lipHalf))

  const arcSteps = 12
  for (let i = 1; i < arcSteps; i++) {
    const a = -Math.PI / 2 + (i / arcSteps) * Math.PI
    const r = lipOuterR + Math.cos(a) * edgeR
    const y = Math.sin(a) * lipHalf
    pts.push(new THREE.Vector2(r, y))
  }

  pts.push(new THREE.Vector2(lipOuterR, lipHalf))
  pts.push(new THREE.Vector2(lipInnerR, lipHalf))
  pts.push(new THREE.Vector2(innerR, recessHalf))
  pts.push(new THREE.Vector2(0, recessHalf))

  const geo = new THREE.LatheGeometry(pts, 64)
  geo.computeVertexNormals()
  return geo
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

/**
 * GlassCoinsBackdrop — Light/Transparent Crystal & Sky-Chrome Glass Coins
 * Flipping and flowing in a seamless loop directly over the open white page background.
 */
export function GlassCoinsBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    renderer.setClearColor(0xffffff, 0)

    const scene = new THREE.Scene()
    scene.background = null

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 14)
    camera.lookAt(0, 0, 0)

    // High-contrast Studio HDRI Environment (White cyclorama + Obsidian & Sky-Blue reflection bands
    // so tinted crystal glass coins have crisp refractive edges on a pure white background)
    const envScene = new THREE.Scene()
    envScene.background = new THREE.Color('#f0f8ff')

    const addPanel = (
      color: string,
      intensity: number,
      pos: [number, number, number],
      rot: [number, number, number],
      scale: [number, number, number],
    ) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
        toneMapped: false,
      })
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat)
      m.position.set(...pos)
      m.rotation.set(...rot)
      m.scale.set(...scale)
      envScene.add(m)
    }

    addPanel('#0a0a0a', 1.0, [-9, 1, 2], [0, Math.PI / 2.2, -0.15], [3.5, 16, 1])
    addPanel('#0a0a0a', 1.0, [9, -1, 2], [0, -Math.PI / 2.2, 0.15], [3.5, 16, 1])
    addPanel('#0284c7', 3.4, [6, 4, 5], [0, -Math.PI / 3, 0.25], [5, 14, 1])
    addPanel('#38bdf8', 3.8, [-6, -3, 5], [0, Math.PI / 3, -0.25], [5, 14, 1])
    addPanel('#ffffff', 3.2, [0, 9, 4], [Math.PI / 2.2, 0, 0], [18, 4, 1])
    addPanel('#bae6fd', 2.4, [0, -8, 3], [-Math.PI / 2.3, 0, 0], [16, 4, 1])

    const pmrem = new THREE.PMREMGenerator(renderer)
    pmrem.compileEquirectangularShader()
    const envRT = pmrem.fromScene(envScene, 0, 0.1, 100)
    scene.environment = envRT.texture
    pmrem.dispose()

    const ambient = new THREE.AmbientLight('#ffffff', 0.85)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.2)
    keyLight.position.set(5, 8, 9)
    scene.add(keyLight)

    const cyanRimLight = new THREE.PointLight('#0ea5e9', 26, 28, 1.8)
    cyanRimLight.position.set(6, 2.5, 5)
    scene.add(cyanRimLight)

    const iceRimLight = new THREE.PointLight('#38bdf8', 22, 26, 1.8)
    iceRimLight.position.set(-6, -2.5, 5)
    scene.add(iceRimLight)

    const coinBodyGeo = createSculptedCoinGeometry(1.0)
    const outerChamferGeo = new THREE.TorusGeometry(0.92, 0.022, 16, 72)
    outerChamferGeo.rotateX(Math.PI / 2)

    const innerGlowRingGeo = new THREE.TorusGeometry(0.67, 0.014, 12, 64)
    innerGlowRingGeo.rotateX(Math.PI / 2)

    const centerEtchGeo = new THREE.RingGeometry(0.24, 0.3, 48)
    centerEtchGeo.rotateX(-Math.PI / 2)

    const glassBodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#cbeafe'),
      transparent: true,
      opacity: 0.68,
      roughness: 0.07,
      metalness: 0.08,
      ior: 1.52,
      reflectivity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      iridescence: 0.28,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.85,
    })

    const chromeRimMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0f172a'),
      emissive: new THREE.Color('#0284c7'),
      emissiveIntensity: 0.38,
      metalness: 0.55,
      roughness: 0.12,
      clearcoat: 1,
      envMapIntensity: 2.2,
    })

    const neonCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#0ea5e9'),
    })

    const frostEtchMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#0284c7'),
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    })

    const buildSingleGlassCoin = (): THREE.Group => {
      const g = new THREE.Group()

      const body = new THREE.Mesh(coinBodyGeo, glassBodyMat)
      g.add(body)

      const topRim = new THREE.Mesh(outerChamferGeo, chromeRimMat)
      topRim.position.y = 0.128
      g.add(topRim)

      const botRim = new THREE.Mesh(outerChamferGeo, chromeRimMat)
      botRim.position.y = -0.128
      g.add(botRim)

      const topGlow = new THREE.Mesh(innerGlowRingGeo, neonCoreMat)
      topGlow.position.y = 0.082
      g.add(topGlow)

      const botGlow = new THREE.Mesh(innerGlowRingGeo, neonCoreMat)
      botGlow.position.y = -0.082
      g.add(botGlow)

      const topEtch = new THREE.Mesh(centerEtchGeo, frostEtchMat)
      topEtch.position.y = 0.078
      g.add(topEtch)

      const botEtch = new THREE.Mesh(centerEtchGeo, frostEtchMat)
      botEtch.position.y = -0.078
      g.add(botEtch)

      return g
    }

    interface CoinStreamConfig {
      count: number
      baseRadius: number
      zCenter: number
      zAmp: number
      slopeY: number
      waveAmpY: number
      yOffset: number
      flipsX: number
      spinsY: number
      direction: 1 | -1
    }

    const STREAMS: CoinStreamConfig[] = [
      {
        count: 13,
        baseRadius: 1.15,
        zCenter: 0.4,
        zAmp: 2.0,
        slopeY: 0.32,
        waveAmpY: 1.25,
        yOffset: 0.1,
        flipsX: 3,
        spinsY: 2,
        direction: 1,
      },
      {
        count: 11,
        baseRadius: 0.8,
        zCenter: -2.8,
        zAmp: 1.4,
        slopeY: -0.25,
        waveAmpY: 1.5,
        yOffset: -0.2,
        flipsX: 4,
        spinsY: 3,
        direction: 1,
      },
    ]

    const streamMeshes = STREAMS.map((cfg) => {
      const coins: THREE.Group[] = []
      for (let i = 0; i < cfg.count; i++) {
        const c = buildSingleGlassCoin()
        scene.add(c)
        coins.push(c)
      }
      return { cfg, coins }
    })

    let vWidth = 16
    let vHeight = 10

    const updateSize = () => {
      const rect = container.getBoundingClientRect()
      if (rect.width < 4 || rect.height < 4) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      renderer.setPixelRatio(dpr)
      renderer.setSize(rect.width, rect.height, false)

      camera.aspect = rect.width / rect.height
      camera.updateProjectionMatrix()

      const dist = camera.position.z
      vHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * dist
      vWidth = vHeight * camera.aspect
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(container)

    const LOOP_SECONDS = 18.0
    const clock = new THREE.Clock()
    let rafId = 0

    const updateStream = (loopT: number) => {
      const spanX = vWidth * 0.72 + 2.4
      const spanY = vHeight * 0.48
      const mobileScale = window.innerWidth < 640 ? 0.78 : 1.0

      for (const { cfg, coins } of streamMeshes) {
        const n = coins.length
        for (let i = 0; i < n; i++) {
          const raw = (i / n + loopT * cfg.direction) % 1
          const u = raw < 0 ? raw + 1 : raw
          const centered = (u - 0.5) * 2

          const env = smoothstep(0.0, 0.09, u) * smoothstep(1.0, 0.91, u)

          const x = centered * spanX
          const y =
            cfg.yOffset +
            centered * spanY * cfg.slopeY +
            Math.sin(u * TAU * 1.5) * cfg.waveAmpY
          const z = cfg.zCenter + Math.cos(u * TAU) * cfg.zAmp

          const coin = coins[i]
          coin.position.set(x, y, z)
          coin.rotation.x = u * TAU * cfg.flipsX + Math.sin(u * TAU) * 0.35 + 0.65
          coin.rotation.y = u * TAU * cfg.spinsY + 0.3
          coin.rotation.z = -0.36 + Math.cos(u * TAU * 2) * 0.26

          const pulse = 0.94 + 0.08 * Math.sin(u * TAU * 2)
          coin.scale.setScalar(Math.max(0.001, cfg.baseRadius * mobileScale * pulse * env))
        }
      }
    }

    updateStream(0.15)

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (document.hidden) return

      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime

      if (!prefersReducedMotion()) {
        const loopT = (elapsed / LOOP_SECONDS) % 1
        updateStream(loopT)
      }

      camera.position.x = damp(camera.position.x, mouse.x * 0.65, 3, dt)
      camera.position.y = damp(camera.position.y, mouse.y * 0.45, 3, dt)
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      coinBodyGeo.dispose()
      outerChamferGeo.dispose()
      innerGlowRingGeo.dispose()
      centerEtchGeo.dispose()
      glassBodyMat.dispose()
      chromeRimMat.dispose()
      neonCoreMat.dispose()
      frostEtchMat.dispose()
      envRT.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div ref={containerRef} className="pointer-events-none relative h-full w-full overflow-hidden">
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  )
}
