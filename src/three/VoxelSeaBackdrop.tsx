import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/spring'
import { mouse } from '../lib/store'

function createMirroredHeadlineTexture(headline: string, subline: string): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 2048
  c.height = 512
  const ctx = c.getContext('2d')!

  ctx.clearRect(0, 0, c.width, c.height)

  // Flip vertically so planar UV projection reads as a true water mirror reflection
  ctx.save()
  ctx.translate(0, c.height)
  ctx.scale(1, -1)

  // Soft cyan atmospheric halo behind reflected letters
  const grad = ctx.createRadialGradient(c.width * 0.5, c.height * 0.42, 30, c.width * 0.5, c.height * 0.45, c.width * 0.46)
  grad.addColorStop(0, 'rgba(56, 189, 248, 0.52)')
  grad.addColorStop(0.55, 'rgba(14, 165, 233, 0.2)')
  grad.addColorStop(1, 'rgba(3, 7, 18, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, c.width, c.height)

  // Main giant headline reflection
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = 'rgba(56, 189, 248, 0.95)'
  ctx.shadowBlur = 34
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 220px Onest, system-ui, -apple-system, sans-serif'
  ctx.fillText(headline, c.width * 0.5, c.height * 0.44)

  // Second crisp pass for high-contrast specular core
  ctx.shadowBlur = 10
  ctx.fillStyle = '#e0f2fe'
  ctx.fillText(headline, c.width * 0.5, c.height * 0.44)

  // Subline reflection
  ctx.shadowBlur = 18
  ctx.fillStyle = '#38bdf8'
  ctx.font = '700 44px Onest, system-ui, -apple-system, sans-serif'
  ctx.fillText(subline, c.width * 0.5, c.height * 0.78)

  ctx.restore()

  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.needsUpdate = true
  return tex
}

export function VoxelSeaBackdrop({
  headline = 'ABONNEMENTS',
  subline = 'AMSTER-TRADE • SIMULATEUR 100 % VIRTUEL',
}: {
  headline?: string
  subline?: string
}) {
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

    renderer.setClearColor(0x030712, 1)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#030712')

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 160)
    camera.position.set(0, 8.6, 20.5)
    camera.lookAt(0, -0.6, -4.5)

    // Responsive voxel grid density
    const isMobile = window.innerWidth < 768
    const cols = isMobile ? 46 : 78
    const rows = isMobile ? 36 : 54
    const total = cols * rows
    const spacing = isMobile ? 0.88 : 0.68
    const boxSize = spacing * 0.9

    // Tall voxel columns so troughs never expose gaps beneath the sea
    const boxGeo = new THREE.BoxGeometry(boxSize, 3.6, boxSize)
    boxGeo.translate(0, -1.8, 0)

    const aGrid = new Float32Array(total * 2)
    const dummy = new THREE.Object3D()
    let idx = 0
    const halfW = ((cols - 1) * spacing) / 2
    const zStart = 12.5

    for (let r = 0; r < rows; r++) {
      const gz = zStart - r * spacing * 1.04
      for (let c = 0; c < cols; c++) {
        const gx = c * spacing - halfW
        aGrid[idx * 2] = gx
        aGrid[idx * 2 + 1] = gz
        idx++
      }
    }

    boxGeo.setAttribute('aGrid', new THREE.InstancedBufferAttribute(aGrid, 2))

    const reflectionTex = createMirroredHeadlineTexture(headline, subline)

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uReflection: { value: reflectionTex },
      uSpanX: { value: halfW * 1.05 },
    }

    const voxelMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        attribute vec2 aGrid;
        uniform float uTime;
        uniform vec2 uMouse;

        varying vec3 vNormalW;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        varying float vWaveH;
        varying vec2 vSlope;

        float waveHeight(vec2 p, float t) {
          float w1 = sin(p.x * 0.34 + t * 1.35) * cos(p.y * 0.28 + t * 0.95) * 0.72;
          float w2 = sin((p.x * 0.58 - p.y * 0.46) + t * 1.85) * 0.36;
          float w3 = cos((p.x * 0.21 + p.y * 0.74) - t * 1.15) * 0.42;
          float chop = sin(p.x * 1.25 + t * 2.4) * sin(p.y * 1.1 - t * 1.9) * 0.11;

          // Interactive cursor wave ripple
          vec2 mWorld = vec2(uMouse.x * 14.0, 2.0 - uMouse.y * 10.0);
          float d = length(p - mWorld);
          float ripple = sin(d * 1.65 - t * 4.2) * exp(-d * 0.16) * 0.55;

          return w1 + w2 + w3 + chop + ripple;
        }

        void main() {
          vec2 gp = aGrid;
          float eps = 0.22;
          float h = waveHeight(gp, uTime);
          float hx = waveHeight(gp + vec2(eps, 0.0), uTime);
          float hz = waveHeight(gp + vec2(0.0, eps), uTime);
          vec2 slope = vec2((hx - h) / eps, (hz - h) / eps);

          vWaveH = h;
          vSlope = slope;
          vLocalPos = position;

          // Place each instanced voxel column at its grid (x, z) and wave height h
          vec3 pos = position;
          pos.xz += gp;
          pos.y += h;

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPos.xyz;
          vNormalW = normalize(normalMatrix * normal);

          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        precision highp float;

        uniform sampler2D uReflection;
        uniform float uSpanX;
        uniform float uTime;

        varying vec3 vNormalW;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        varying float vWaveH;
        varying vec2 vSlope;

        void main() {
          vec3 N = normalize(vNormalW);
          bool isTop = vLocalPos.y > -0.04;

          // Crisp voxel bevel edge factor on the top cap of each cube
          vec2 cellEdge = abs(vLocalPos.xz) / ${ (boxSize * 0.5).toFixed(4) };
          float edgeLine = smoothstep(0.76, 0.98, max(cellEdge.x, cellEdge.y));

          // Base deep obsidian & electric blue ocean palette
          vec3 deepCol = vec3(0.012, 0.028, 0.072);
          vec3 midCol = vec3(0.035, 0.115, 0.245);
          vec3 crestCol = vec3(0.14, 0.54, 0.86);

          float heightMix = clamp((vWaveH + 1.35) / 2.7, 0.0, 1.0);
          vec3 base = mix(deepCol, midCol, heightMix);

          if (isTop) {
            // Perturb normal with analytic wave slope for realistic shimmering mirror facets
            vec3 waveN = normalize(vec3(-vSlope.x * 0.85, 1.0, -vSlope.y * 0.85));
            vec3 V = normalize(cameraPosition - vWorldPos);
            float fresnel = pow(1.0 - clamp(dot(waveN, V), 0.0, 1.0), 2.8);

            // Planar mirror reflection mapping of the Giant Headline across the voxel sea
            float u = (vWorldPos.x / (uSpanX * 1.48)) + 0.5 + vSlope.x * 0.052;
            float v = clamp((-vWorldPos.z + 11.5) / 24.5 + vSlope.y * 0.065, 0.0, 1.0);

            vec4 refl = vec4(0.0);
            if (u > 0.01 && u < 0.99 && v > 0.01 && v < 0.99) {
              refl = texture2D(uReflection, vec2(u, v));
            }

            // Distance & crest shimmer modulation
            float shimmer = 0.72 + 0.28 * sin(vWorldPos.x * 1.9 + vWorldPos.z * 1.4 - uTime * 3.1);
            float reflMask = smoothstep(0.02, 0.92, 1.0 - abs(v - 0.44) * 1.65);

            vec3 col = base + crestCol * (fresnel * 0.58 + smoothstep(0.35, 1.15, vWaveH) * 0.24);
            col += refl.rgb * refl.a * shimmer * reflMask * 1.38;

            // Subtle bright rim on voxel edges
            col += vec3(0.22, 0.74, 0.97) * edgeLine * (0.14 + refl.a * 0.32 + heightMix * 0.12);
            base = col;
          } else {
            // Vertical voxel side walls: darker obsidian with subtle cyan bounce light
            float sideLight = clamp(dot(N, normalize(vec3(0.35, 0.6, 0.75))), 0.0, 1.0);
            float depthFade = smoothstep(-2.4, 0.0, vLocalPos.y);
            base = mix(vec3(0.008, 0.016, 0.042), midCol * (0.55 + sideLight * 0.55), depthFade);
            base += vec3(0.12, 0.55, 0.85) * edgeLine * depthFade * 0.08;
          }

          // Horizon & near-camera atmospheric fog into #030712
          float distZ = abs(vWorldPos.z - 2.0);
          float fog = smoothstep(13.0, 28.0, distZ) + smoothstep(17.5, 25.0, abs(vWorldPos.x));
          vec3 fogCol = vec3(0.0118, 0.0275, 0.0706); // #030712
          vec3 finalCol = mix(base, fogCol, clamp(fog, 0.0, 1.0));

          gl_FragColor = vec4(finalCol, 1.0);
        }
      `,
    })

    const mesh = new THREE.InstancedMesh(boxGeo, voxelMat, total)
    for (let i = 0; i < total; i++) {
      dummy.position.set(aGrid[i * 2], 0, aGrid[i * 2 + 1])
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.frustumCulled = false
    scene.add(mesh)

    const resize = () => {
      const rect = container.getBoundingClientRect()
      if (rect.width < 10 || rect.height < 10) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      renderer.setPixelRatio(dpr)
      renderer.setSize(rect.width, rect.height, false)
      camera.aspect = rect.width / rect.height
      // Pull camera slightly higher/back on narrow portrait phones so full mirrored text fits
      if (camera.aspect < 0.85) {
        camera.position.set(0, 9.8, 24.0)
        camera.lookAt(0, -0.8, -3.5)
      } else {
        camera.position.set(0, 8.6, 20.5)
        camera.lookAt(0, -0.6, -4.5)
      }
      camera.updateProjectionMatrix()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const clock = new THREE.Clock()
    let rafId = 0
    const smoothMouse = new THREE.Vector2(0, 0)

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)

      if (!prefersReducedMotion()) {
        uniforms.uTime.value += dt
      }

      smoothMouse.x += (mouse.x - smoothMouse.x) * Math.min(1, dt * 4.5)
      smoothMouse.y += (mouse.y - smoothMouse.y) * Math.min(1, dt * 4.5)
      uniforms.uMouse.value.copy(smoothMouse)

      camera.position.x += (smoothMouse.x * 0.9 - camera.position.x) * Math.min(1, dt * 2.5)
      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      reflectionTex.dispose()
      boxGeo.dispose()
      voxelMat.dispose()
      renderer.dispose()
    }
  }, [headline, subline])

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden bg-obsidian">
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      {/* Atmospheric sky glow above horizon + seamless top/bottom vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[44%] bg-[radial-gradient(ellipse_70%_65%_at_50%_72%,rgba(56,189,248,0.18),rgba(3,7,18,0.88)_68%,#030712_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-obsidian via-obsidian/65 to-transparent"
      />
    </div>
  )
}
