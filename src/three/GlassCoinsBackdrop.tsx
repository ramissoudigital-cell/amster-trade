import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/spring'
import { mouse } from '../lib/store'

const TAU = Math.PI * 2
const damp = THREE.MathUtils.damp

/**
 * Builds a smooth molded crystal-glass coin profile via LatheGeometry:
 * recessed medallion faces + raised lip + rounded bullnose glass edge
 * so studio reflections & physical refraction sweep naturally as each coin flips.
 */
function createSculptedCoinGeometry(radius = 1.0): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = []
  const innerR = radius * 0.66
  const lipInnerR = radius * 0.76
  const lipOuterR = radius * 0.87
  const recessHalf = radius * 0.075
  const lipHalf = radius * 0.135
  const edgeR = radius - lipOuterR

  // Bottom center -> bottom recessed face -> bottom raised lip
  pts.push(new THREE.Vector2(0, -recessHalf))
  pts.push(new THREE.Vector2(innerR, -recessHalf))
  pts.push(new THREE.Vector2(lipInnerR, -lipHalf))
  pts.push(new THREE.Vector2(lipOuterR, -lipHalf))

  // Smooth rounded bullnose outer glass edge (-90deg to +90deg)
  const arcSteps = 12
  for (let i = 1; i < arcSteps; i++) {
    const a = -Math.PI / 2 + (i / arcSteps) * Math.PI
    const r = lipOuterR + Math.cos(a) * edgeR
    const y = Math.sin(a) * lipHalf
    pts.push(new THREE.Vector2(r, y))
  }

  // Top raised lip -> top recessed face -> top center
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
 * GlassCoinsBackdrop — "Glowing glass coins that flip and flow in a seamless loop"
 * Physically-transmissive crystal & chrome coins flowing along braided 3D ribbons,
 * refracting an animated midnight-cyan caustic studio backdrop in real time.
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
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.setClearColor(0x030712, 1)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#030712')

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 14)
    camera.lookAt(0, 0, 0)

    // Studio Glass & Chrome HDRI Environment (high-contrast softboxes + cyan rim strips)
    const envScene = new THREE.Scene()
    envScene.background = new THREE.Color('#020611')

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

    addPanel('#ffffff', 4.2, [0, 9, 4], [Math.PI / 2.3, 0, 0], [16, 3.2, 1])
    addPanel('#38bdf8', 5.0, [8, 2, 3], [0, -Math.PI / 2.2, 0.2], [3.5, 14, 1])
    addPanel('#bae6fd', 3.6, [-8, -1, 4], [0, Math.PI / 2.2, -0.2], [3.0, 12, 1])
    addPanel('#0ea5e9', 2.8, [0, -8, 3], [-Math.PI / 2.4, 0, 0], [14, 2.8, 1])
    addPanel('#ffffff', 2.5, [-3, 4, 8], [0, 0, 0.4], [8, 1.1, 1])
    addPanel('#7dd3fc', 3.2, [4, -3, -7], [0, Math.PI, -0.3], [12, 2.2, 1])

    const pmrem = new THREE.PMREMGenerator(renderer)
    pmrem.compileEquirectangularShader()
    const envRT = pmrem.fromScene(envScene, 0, 0.1, 100)
    scene.environment = envRT.texture
    pmrem.dispose()

    // Opaque Caustic Light-Ribbon Backdrop Plane (refracted directly through each glass coin!)
    const bgGeo = new THREE.PlaneGeometry(70, 44)
    const bgMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: 1.6 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uAspect;
        varying vec2 vUv;

        void main() {
          vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

          // Flowing diagonal caustic ribbons that glass coins refract & magnify
          float wave1 = sin(p.x * 2.6 - p.y * 3.1 - uTime * 0.55) * 0.5 + 0.5;
          float wave2 = sin(p.x * 4.2 + p.y * 2.4 + uTime * 0.38) * 0.5 + 0.5;
          float ribbon = pow(wave1 * 0.65 + wave2 * 0.35, 3.2);

          float diagDist = abs(p.y - p.x * 0.28 - sin(p.x * 1.8 + uTime * 0.4) * 0.12);
          float coreGlow = exp(-diagDist * 3.4);
          float radial = exp(-dot(p, p) * 1.15);

          vec3 base = vec3(0.012, 0.024, 0.058);
          vec3 deepBlue = vec3(0.02, 0.16, 0.34);
          vec3 skyCyan = vec3(0.16, 0.66, 0.96);
          vec3 iceSpec = vec3(0.76, 0.93, 1.0);

          vec3 col = base;
          col += deepBlue * radial * 0.85;
          col += skyCyan * coreGlow * 0.42;
          col += mix(skyCyan, iceSpec, 0.45) * ribbon * radial * 0.52;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthWrite: false,
    })
    const bgMesh = new THREE.Mesh(bgGeo, bgMat)
    bgMesh.position.z = -15
    scene.add(bgMesh)

    // Scene Lights for Crisp Rim Highlights
    const ambient = new THREE.AmbientLight('#e0f2fe', 0.35)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.6)
    keyLight.position.set(5, 8, 9)
    scene.add(keyLight)

    const cyanRimLight = new THREE.PointLight('#38bdf8', 38, 28, 1.8)
    cyanRimLight.position.set(6, 2.5, 5)
    scene.add(cyanRimLight)

    const iceRimLight = new THREE.PointLight('#bae6fd', 26, 26, 1.8)
    iceRimLight.position.set(-6, -2.5, 5)
    scene.add(iceRimLight)

    // Shared Geometries & Materials for Glass Coins
    const coinBodyGeo = createSculptedCoinGeometry(1.0)
    const outerChamferGeo = new THREE.TorusGeometry(0.92, 0.022, 16, 72)
    outerChamferGeo.rotateX(Math.PI / 2)

    const innerGlowRingGeo = new THREE.TorusGeometry(0.67, 0.013, 12, 64)
    innerGlowRingGeo.rotateX(Math.PI / 2)

    const centerEtchGeo = new THREE.RingGeometry(0.24, 0.3, 48)
    centerEtchGeo.rotateX(-Math.PI / 2)

    const glassBodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef9ff'),
      transmission: 0.94,
      opacity: 1,
      ior: 1.52,
      thickness: 0.95,
      attenuationColor: new THREE.Color('#38bdf8'),
      attenuationDistance: 1.65,
      roughness: 0.055,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      iridescence: 0.32,
      iridescenceIOR: 1.35,
      envMapIntensity: 2.35,
    })

    const chromeRimMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      emissive: new THREE.Color('#0ea5e9'),
      emissiveIntensity: 0.42,
      metalness: 0.45,
      roughness: 0.06,
      clearcoat: 1,
      envMapIntensity: 2.8,
    })

    const neonCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.42, 1.45, 2.15),
      toneMapped: false,
    })

    const frostEtchMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#bae6fd'),
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    })

    const buildSingleGlassCoin = (): THREE.Group => {
      const g = new THREE.Group()

      // Transmissive molded crystal body
      const body = new THREE.Mesh(coinBodyGeo, glassBodyMat)
      g.add(body)

      // Front & back chrome-glass specular rims
      const topRim = new THREE.Mesh(outerChamferGeo, chromeRimMat)
      topRim.position.y = 0.128
      g.add(topRim)

      const botRim = new THREE.Mesh(outerChamferGeo, chromeRimMat)
      botRim.position.y = -0.128
      g.add(botRim)

      // Front & back glowing cyan recessed rings
      const topGlow = new THREE.Mesh(innerGlowRingGeo, neonCoreMat)
      topGlow.position.y = 0.082
      g.add(topGlow)

      const botGlow = new THREE.Mesh(innerGlowRingGeo, neonCoreMat)
      botGlow.position.y = -0.082
      g.add(botGlow)

      // Subtle frosted inner emblem ring on both faces
      const topEtch = new THREE.Mesh(centerEtchGeo, frostEtchMat)
      topEtch.position.y = 0.078
      g.add(topEtch)

      const botEtch = new THREE.Mesh(centerEtchGeo, frostEtchMat)
      botEtch.position.y = -0.078
      g.add(botEtch)

      return g
    }

    // Two Seamless Flowing Streams of Flipping Glass Coins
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
      // Primary foreground stream: bold sculpted glass coins flipping cleanly across the stage
      {
        count: 13,
        baseRadius: 1.18,
        zCenter: 0.6,
        zAmp: 2.1,
        slopeY: 0.34,
        waveAmpY: 1.25,
        yOffset: 0.15,
        flipsX: 3,
        spinsY: 2,
        direction: 1,
      },
      // Secondary harmonic stream: slightly deeper counter-flowing glass coins for rich depth
      {
        count: 11,
        baseRadius: 0.82,
        zCenter: -2.9,
        zAmp: 1.4,
        slopeY: -0.26,
        waveAmpY: 1.55,
        yOffset: -0.25,
        flipsX: 4,
        spinsY: 3,
        direction: 1,
      },
    ]

    const streamMeshes: { cfg: CoinStreamConfig; coins: THREE.Group[] }[] = STREAMS.map((cfg) => {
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
      bgMat.uniforms.uAspect.value = camera.aspect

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
          // Pure periodic parameter u in [0, 1): guarantees 100% seamless loop wrap
          const raw = (i / n + loopT * cfg.direction) % 1
          const u = raw < 0 ? raw + 1 : raw
          const centered = (u - 0.5) * 2 // [-1, 1]

          // Smooth off-screen entry/exit envelope
          const env = smoothstep(0.0, 0.09, u) * smoothstep(1.0, 0.91, u)

          const x = centered * spanX
          const y =
            cfg.yOffset +
            centered * spanY * cfg.slopeY +
            Math.sin(u * TAU * 1.5) * cfg.waveAmpY
          const z = cfg.zCenter + Math.cos(u * TAU) * cfg.zAmp

          const coin = coins[i]
          coin.position.set(x, y, z)

          // Continuous integer-multiple rotations over u in [0, 1) -> zero seam at wrap
          coin.rotation.x = u * TAU * cfg.flipsX + Math.sin(u * TAU) * 0.35 + 0.65
          coin.rotation.y = u * TAU * cfg.spinsY + 0.3
          coin.rotation.z = -0.36 + Math.cos(u * TAU * 2) * 0.26

          const pulse = 0.94 + 0.08 * Math.sin(u * TAU * 2)
          coin.scale.setScalar(Math.max(0.001, cfg.baseRadius * mobileScale * pulse * env))
        }
      }
    }

    // Position coins immediately for first frame (and reduced motion)
    updateStream(0.15)

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (document.hidden) return

      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime

      if (!prefersReducedMotion()) {
        const loopT = (elapsed / LOOP_SECONDS) % 1
        updateStream(loopT)
        bgMat.uniforms.uTime.value = elapsed
      }

      // Gentle interactive studio camera parallax
      camera.position.x = damp(camera.position.x, mouse.x * 0.65, 3, dt)
      camera.position.y = damp(camera.position.y, mouse.y * 0.45, 3, dt)
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      bgGeo.dispose()
      bgMat.dispose()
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
    <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-obsidian">
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      {/* Top & bottom subtle framing vignette so foreground typography & cards stay ultra-legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-obsidian/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-obsidian/80 to-transparent"
      />
    </div>
  )
}
