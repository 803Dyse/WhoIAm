'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SIMPLEX_3D } from './noise'

/**
 * One persistent WebGL scene behind the whole page.
 * - A GPU particle field that morphs between 6 shapes, one per key section,
 *   driven by scroll position (all interpolation happens in the vertex shader).
 * - An iridescent, noise-displaced blob that lives in the hero.
 */

const ANCHORS = ['hero', 'about', 'skills', 'projects', 'education', 'contact']

function rand(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function buildShapes(count: number, mobile: boolean, displayFont: string) {
  const r = rand(42)
  const shapes: Float32Array[] = []
  const ox = mobile ? 0 : 1
  const sc = mobile ? 0.62 : 1

  // 0. Hero: fibonacci sphere halo around the blob
  {
    const a = new Float32Array(count * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const rad = Math.sqrt(1 - y * y)
      const th = golden * i
      const R = (2.35 + (r() - 0.5) * 0.25 + (r() < 0.08 ? r() * 1.6 : 0)) * sc
      a[i * 3] = Math.cos(th) * rad * R
      a[i * 3 + 1] = y * R
      a[i * 3 + 2] = Math.sin(th) * rad * R
    }
    shapes.push(a)
  }

  // 1. About: wireframe globe (latitude rings + meridians), tilted, to the right
  {
    const a = new Float32Array(count * 3)
    const R = 2.1 * sc
    const tilt = 0.41
    for (let i = 0; i < count; i++) {
      let x, y, z
      if (i % 2 === 0) {
        const lat = (Math.round((r() * 2 - 1) * 6) / 6) * (Math.PI / 2) * 0.92
        const lon = r() * Math.PI * 2
        x = Math.cos(lat) * Math.cos(lon); y = Math.sin(lat); z = Math.cos(lat) * Math.sin(lon)
      } else {
        const lon = (Math.floor(r() * 12) / 12) * Math.PI * 2
        const lat = (r() * 2 - 1) * (Math.PI / 2)
        x = Math.cos(lat) * Math.cos(lon); y = Math.sin(lat); z = Math.cos(lat) * Math.sin(lon)
      }
      const j = 1 + (r() - 0.5) * 0.02
      const yy = y * Math.cos(tilt) - x * Math.sin(tilt)
      const xx = y * Math.sin(tilt) + x * Math.cos(tilt)
      a[i * 3] = xx * R * j + 2.6 * ox
      a[i * 3 + 1] = yy * R * j
      a[i * 3 + 2] = z * R * j
    }
    shapes.push(a)
  }

  // 2. Skills: (2,3) torus knot with a volumetric tube
  {
    const a = new Float32Array(count * 3)
    const P = 2, Q = 3
    for (let i = 0; i < count; i++) {
      const t = r() * Math.PI * 2
      const rr = 1.3 + 0.55 * Math.cos(Q * t)
      const cx = rr * Math.cos(P * t), cy = rr * Math.sin(P * t), cz = 0.55 * Math.sin(Q * t)
      const tube = 0.28 * Math.sqrt(r())
      const ang = r() * Math.PI * 2
      a[i * 3] = (cx + Math.cos(ang) * tube) * sc * 1.15 - 2.7 * ox
      a[i * 3 + 1] = (cy + Math.sin(ang) * tube) * sc * 1.15
      a[i * 3 + 2] = (cz + Math.cos(ang + 1.3) * tube) * sc * 1.15
    }
    shapes.push(a)
  }

  // 3. Projects: undulating terrain grid below the cards
  {
    const a = new Float32Array(count * 3)
    const side = Math.ceil(Math.sqrt(count))
    for (let i = 0; i < count; i++) {
      const gx = (i % side) / side - 0.5
      const gz = Math.floor(i / side) / side - 0.5
      const x = gx * 16, z = gz * 9
      const y = Math.sin(x * 0.55) * 0.45 + Math.cos(z * 0.8 + x * 0.25) * 0.4
      a[i * 3] = x
      a[i * 3 + 1] = y - 2.4
      a[i * 3 + 2] = z - 1.5
    }
    shapes.push(a)
  }

  // 4. Education: double helix (DNA of learning), horizontal
  {
    const a = new Float32Array(count * 3)
    const L = mobile ? 7 : 12
    for (let i = 0; i < count; i++) {
      const u = r()
      const x = (u - 0.5) * L
      const ph = u * Math.PI * 7
      const kind = r()
      let y, z
      if (kind < 0.8) {
        const strand = kind < 0.4 ? 0 : Math.PI
        const tr = 0.08 * Math.sqrt(r())
        y = Math.cos(ph + strand) * 1.1 + (r() - 0.5) * tr
        z = Math.sin(ph + strand) * 1.1 + (r() - 0.5) * tr
      } else {
        // rungs
        const k = Math.round(u * 70) / 70
        const ph2 = k * Math.PI * 7
        const m = r() * 2 - 1
        y = Math.cos(ph2) * 1.1 * m
        z = Math.sin(ph2) * 1.1 * m
        a[i * 3] = (k - 0.5) * L
        a[i * 3 + 1] = y
        a[i * 3 + 2] = z
        continue
      }
      a[i * 3] = x
      a[i * 3 + 1] = y
      a[i * 3 + 2] = z
    }
    shapes.push(a)
  }

  // 5. Contact: "AM" monogram sampled from a canvas
  {
    const a = new Float32Array(count * 3)
    const W = 900, H = 420
    const c = document.createElement('canvas')
    c.width = W; c.height = H
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `900 360px ${displayFont || 'Arial Black'}, Arial Black, sans-serif`
    ctx.fillText('AM', W / 2, H / 2 + 10)
    const data = ctx.getImageData(0, 0, W, H).data
    const pts: number[] = []
    for (let y = 0; y < H; y += 3) for (let x = 0; x < W; x += 3) if (data[(y * W + x) * 4 + 3] > 128) pts.push(x, y)
    const scale = (mobile ? 5 : 9) / W
    for (let i = 0; i < count; i++) {
      const k = Math.floor(r() * (pts.length / 2)) * 2
      a[i * 3] = (pts[k] - W / 2 + (r() - 0.5) * 3) * scale
      a[i * 3 + 1] = -(pts[k + 1] - H / 2 + (r() - 0.5) * 3) * scale + 0.3
      a[i * 3 + 2] = (r() - 0.5) * 0.5
    }
    shapes.push(a)
  }
  return shapes
}

const particleVertex = /* glsl */ `
  attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute vec3 p4; attribute vec3 p5;
  attribute float aRand;
  uniform float uProg; uniform float uTime; uniform vec3 uMouse; uniform float uSize; uniform float uBurst;
  varying float vAlpha; varying vec3 vColor;

  vec3 pick(float i) {
    if (i < 0.5) return position;
    if (i < 1.5) return p1;
    if (i < 2.5) return p2;
    if (i < 3.5) return p3;
    if (i < 4.5) return p4;
    return p5;
  }

  void main() {
    float p = clamp(uProg + (aRand - 0.5) * 0.45, 0.0, 5.0);
    float i = floor(p);
    float f = smoothstep(0.0, 1.0, fract(p));
    vec3 pos = mix(pick(i), pick(min(i + 1.0, 5.0)), f);
    float tr = sin(f * 3.14159);

    // living turbulence (stronger mid-transition)
    float t = uTime * 0.6;
    pos += vec3(
      sin(t + aRand * 40.0 + pos.y * 1.7),
      cos(t * 0.9 + aRand * 25.0 + pos.x * 1.3),
      sin(t * 1.1 + aRand * 13.0 + pos.z * 1.5)
    ) * (0.035 + tr * 0.55 + uBurst * 0.4);

    // terrain ripple when in "projects" shape
    float wTerrain = 1.0 - clamp(abs(p - 3.0), 0.0, 1.0);
    pos.y += sin(pos.x * 0.8 + uTime * 1.2) * cos(pos.z * 0.9 + uTime) * 0.25 * wTerrain;

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vec3 d = world.xyz - uMouse;
    float dist = length(d.xy);
    world.xyz += normalize(d + 0.0001) * smoothstep(1.6, 0.0, dist) * 0.75;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aRand * 1.4) * (8.0 / -mv.z);

    vec3 acid = vec3(0.784, 1.0, 0.18);
    vec3 volt = vec3(0.133, 0.882, 1.0);
    vec3 plasma = vec3(0.54, 0.36, 1.0);
    vec3 ember = vec3(1.0, 0.36, 0.54);
    float h = fract(aRand * 3.0 + pos.y * 0.08 + uProg * 0.17);
    vColor = h < 0.33 ? mix(acid, volt, h * 3.0) : h < 0.66 ? mix(volt, plasma, (h - 0.33) * 3.0) : mix(plasma, ember, (h - 0.66) * 3.0);
    vColor = mix(vColor, vec3(1.0), step(0.97, aRand) * 0.7);
    vAlpha = (0.35 + aRand * 0.65) * smoothstep(-14.0, -3.0, mv.z);
  }
`

const particleFragment = /* glsl */ `
  varying float vAlpha; varying vec3 vColor;
  uniform float uOpacity;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a = pow(a, 1.6);
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity);
  }
`

const blobVertex = /* glsl */ `
  ${SIMPLEX_3D}
  uniform float uTime; uniform float uAmp; uniform vec2 uPointer;
  varying vec3 vNormal; varying vec3 vView; varying float vNoise;
  float disp(vec3 p) {
    float n = snoise(p * 1.1 + vec3(uTime * 0.25, uTime * 0.18, 0.0));
    n += 0.5 * snoise(p * 2.6 - vec3(0.0, uTime * 0.3, uTime * 0.2));
    return n;
  }
  void main() {
    vec3 p = position;
    float n = disp(p + vec3(uPointer * 0.6, 0.0));
    vNoise = n;
    vec3 displaced = p + normal * n * uAmp;
    // approximate normal with neighbours
    float e = 0.01;
    vec3 tangent = normalize(cross(normal, vec3(0.0, 1.0, 0.0)) + vec3(0.0001));
    vec3 bitangent = normalize(cross(normal, tangent));
    vec3 a = p + tangent * e; vec3 b = p + bitangent * e;
    vec3 da = a + normal * disp(a + vec3(uPointer * 0.6, 0.0)) * uAmp;
    vec3 db = b + normal * disp(b + vec3(uPointer * 0.6, 0.0)) * uAmp;
    vNormal = normalize(normalMatrix * normalize(cross(da - displaced, db - displaced)));
    vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const blobFragment = /* glsl */ `
  uniform float uTime; uniform float uOpacity;
  varying vec3 vNormal; varying vec3 vView; varying float vNoise;
  vec3 pal(float t) { return 0.5 + 0.5 * cos(6.28318 * (vec3(1.0) * t + vec3(0.0, 0.33, 0.67))); }
  void main() {
    vec3 n = normalize(vNormal);
    float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.2);
    vec3 irid = pal(fres * 0.9 + vNoise * 0.25 + uTime * 0.05 + n.y * 0.2);
    irid = mix(irid, vec3(0.78, 1.0, 0.18), smoothstep(0.6, 1.0, vNoise) * 0.5);
    vec3 base = vec3(0.02, 0.02, 0.04);
    vec3 L = normalize(vec3(0.5, 0.8, 0.6));
    float spec = pow(max(dot(reflect(-L, n), vView), 0.0), 40.0);
    vec3 col = mix(base, irid, 0.25 + fres * 0.95) + spec * 0.9;
    gl_FragColor = vec4(col, uOpacity);
  }
`

export default function Experience() {
  const mount = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mount.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.innerWidth < 768

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.75))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, 9)

    // ---------- Particles ----------
    const COUNT = mobile ? 7000 : 18000
    const displayFont = getComputedStyle(document.documentElement).getPropertyValue('--font-display').split(',')[0].trim()
    const shapes = buildShapes(COUNT, mobile, displayFont)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3))
    for (let s = 1; s < 6; s++) geo.setAttribute('p' + s, new THREE.BufferAttribute(shapes[s], 3))
    const rnd = new Float32Array(COUNT)
    const rr = rand(7)
    for (let i = 0; i < COUNT; i++) rnd[i] = rr()
    geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1))
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50)

    const pUniforms = {
      uProg: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uSize: { value: (mobile ? 2.2 : 2.6) * renderer.getPixelRatio() },
      uOpacity: { value: 0 },
      uBurst: { value: 0 },
    }
    const pMat = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geo, pMat)
    scene.add(points)

    // ---------- Blob ----------
    const bUniforms = { uTime: { value: 0 }, uAmp: { value: 0.32 }, uOpacity: { value: 1 }, uPointer: { value: new THREE.Vector2() } }
    const blob = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.25, mobile ? 48 : 96),
      new THREE.ShaderMaterial({ vertexShader: blobVertex, fragmentShader: blobFragment, uniforms: bUniforms, transparent: true })
    )
    blob.scale.setScalar(0.001)
    scene.add(blob)

    // ---------- Section anchors ----------
    let anchorTops: number[] = []
    const measure = () => {
      anchorTops = ANCHORS.map((id) => {
        const s = document.getElementById(id)
        if (!s) return 0
        const host = (s.parentElement?.classList.contains('pin-spacer') ? s.parentElement : s) as HTMLElement
        return host.getBoundingClientRect().top + window.scrollY
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('app:refresh', measure)

    const progressFromScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.45
      if (!anchorTops.length) return 0
      for (let i = anchorTops.length - 1; i >= 0; i--) {
        if (y >= anchorTops[i]) {
          if (i === anchorTops.length - 1) return i
          const span = Math.max(1, anchorTops[i + 1] - anchorTops[i])
          const local = (y - anchorTops[i]) / span
          // hold the shape for most of the section, morph near the end
          return i + THREE.MathUtils.smoothstep(local, 0.55, 1.0)
        }
      }
      return 0
    }

    // ---------- Pointer ----------
    const pointer = new THREE.Vector2(0, 0)
    const pointerSmooth = new THREE.Vector2(0, 0)
    const ray = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const hit = new THREE.Vector3()
    let pointerActive = false
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
      pointerActive = true
    }
    const onLeave = () => { pointerActive = false }
    let burst = 0
    const onDown = () => { burst = 1 }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      measure()
    }
    window.addEventListener('resize', onResize)

    // ---------- Loop ----------
    const clock = new THREE.Clock()
    let prog = 0
    let raf = 0
    let intro = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime * (reduced ? 0.2 : 1)
      const loaded = document.documentElement.classList.contains('loaded')
      intro = THREE.MathUtils.damp(intro, loaded ? 1 : 0, 2.2, dt)

      const target = progressFromScroll()
      prog = THREE.MathUtils.damp(prog, target, 4, dt)
      burst = THREE.MathUtils.damp(burst, 0, 3, dt)

      pointerSmooth.lerp(pointer, 0.06)
      ray.setFromCamera(pointerSmooth, camera)
      ray.ray.intersectPlane(plane, hit)
      if (pointerActive) pUniforms.uMouse.value.copy(hit)
      else pUniforms.uMouse.value.set(99, 99, 0)

      pUniforms.uProg.value = prog
      pUniforms.uTime.value = t
      pUniforms.uOpacity.value = intro * 0.95
      pUniforms.uBurst.value = burst

      const spinTarget = prog >= 2.5 && prog <= 3.5 ? 0 : 1
      points.rotation.y += dt * 0.06 * spinTarget * (reduced ? 0 : 1)
      if (prog > 2.5 && prog < 3.6) points.rotation.y = THREE.MathUtils.damp(points.rotation.y, Math.round(points.rotation.y / (Math.PI * 2)) * Math.PI * 2, 3, dt)
      if (prog > 4.5) points.rotation.y = THREE.MathUtils.damp(points.rotation.y, Math.round(points.rotation.y / (Math.PI * 2)) * Math.PI * 2, 4, dt)
      points.rotation.x = THREE.MathUtils.damp(points.rotation.x, pointerSmooth.y * 0.15, 2, dt)

      // blob only in hero
      const heroW = 1 - THREE.MathUtils.smoothstep(prog, 0.05, 0.6)
      const bs = Math.max(0.001, heroW * intro * (mobile ? 0.75 : 1))
      blob.scale.setScalar(bs)
      blob.visible = bs > 0.01
      blob.rotation.y = t * 0.15 + pointerSmooth.x * 0.6
      blob.rotation.x = pointerSmooth.y * 0.4
      bUniforms.uTime.value = t
      bUniforms.uAmp.value = 0.28 + burst * 0.35
      bUniforms.uPointer.value.copy(pointerSmooth)

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerSmooth.x * 0.6, 2, dt)
      camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerSmooth.y * 0.4, 2, dt)
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    tick()

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else { clock.getDelta(); tick() }
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('app:refresh', measure)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      geo.dispose(); pMat.dispose()
      blob.geometry.dispose(); (blob.material as THREE.Material).dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={mount} aria-hidden className="fixed inset-0 z-0 pointer-events-none" />
}
