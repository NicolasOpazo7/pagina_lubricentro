import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Simulador de carretera en 3D (Three.js), con fondo transparente.
 * El auto se modela en código (sin archivos externos): carrocería extruida desde su perfil,
 * cabina, vidrios, focos y ruedas. Cada rueda se apoya en un cabezal rojo que sube y baja
 * como si el auto pasara por baches; la carrocería cabecea y se inclina con la suspensión.
 * La escena solo se dibuja mientras está en pantalla.
 */

const WHEEL_R = 0.34
const AXLE_X = 1.32 // distancia del centro a cada eje
const TRACK_Z = 0.79 // distancia del centro a cada rueda: asoman apenas bajo la carrocería, como en un auto real
const BASE = 0.42 // altura del plato del cabezal en reposo
const ARCH_R = 0.5
// Frente hacia el espectador, girado un poco hacia la izquierda de la pantalla
const ROT_Y = -1.96

/** Perfil lateral de la carrocería baja, con los pasos de rueda recortados. */
function lowerBodyShape() {
  const s = new THREE.Shape()
  const a = 0.24 // ángulo bajo la horizontal donde empieza el paso de rueda
  const bottom = WHEEL_R - ARCH_R * Math.sin(a)
  s.moveTo(-2.14, 0.36)
  s.quadraticCurveTo(-2.2, 0.7, -2.16, 0.9)
  s.quadraticCurveTo(-2.12, 1.0, -1.96, 1.01)
  s.lineTo(1.0, 1.0)
  s.bezierCurveTo(1.55, 0.97, 1.95, 0.9, 2.14, 0.8)
  s.quadraticCurveTo(2.26, 0.72, 2.25, 0.56)
  s.lineTo(2.22, 0.36)
  s.quadraticCurveTo(2.18, bottom, 2.0, bottom)
  s.lineTo(AXLE_X + ARCH_R * Math.cos(a), bottom)
  s.absarc(AXLE_X, WHEEL_R, ARCH_R, -a, Math.PI + a, false)
  s.lineTo(-AXLE_X + ARCH_R * Math.cos(a), bottom)
  s.absarc(-AXLE_X, WHEEL_R, ARCH_R, -a, Math.PI + a, false)
  s.lineTo(-1.96, bottom)
  s.quadraticCurveTo(-2.12, bottom, -2.14, 0.36)
  return s
}

/** Perfil de la cabina: se dibuja como vidrio oscuro continuo (pilares negros). */
function cabinShape() {
  const s = new THREE.Shape()
  s.moveTo(-1.96, 0.98)
  s.lineTo(-1.74, 1.38)
  s.quadraticCurveTo(-1.62, 1.5, -1.36, 1.51)
  s.lineTo(0.02, 1.52)
  s.quadraticCurveTo(0.3, 1.5, 0.42, 1.42)
  s.lineTo(1.12, 0.98)
  s.lineTo(-1.96, 0.98)
  return s
}

/** Techo pintado sobre la cabina. */
function roofShape() {
  const s = new THREE.Shape()
  s.moveTo(-1.5, 1.5)
  s.quadraticCurveTo(-1.42, 1.555, -1.25, 1.56)
  s.lineTo(-0.05, 1.565)
  s.quadraticCurveTo(0.18, 1.555, 0.26, 1.5)
  s.lineTo(-1.5, 1.5)
  return s
}

/**
 * Deforma la geometría para que no parezca una caja: el techo se angosta hacia arriba
 * (caída de la cabina) y la nariz y la cola se redondean vistas desde arriba.
 */
function sculpt(g: THREE.BufferGeometry, roofTaper: number) {
  const p = g.attributes.position as THREE.BufferAttribute
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    let k = 1
    k *= 1 - roofTaper * clamp01((y - 0.98) / 0.58)
    k *= 1 - 0.05 * clamp01((y - 0.82) / 0.2) // hombro de la carrocería
    k *= 1 - 0.04 * clamp01((0.42 - y) / 0.2) // bajo de la puerta
    if (x > 1.6) k *= 1 - 0.13 * Math.pow((x - 1.6) / 0.75, 2)
    if (x < -1.75) k *= 1 - 0.09 * Math.pow((-1.75 - x) / 0.5, 2)
    p.setZ(i, p.getZ(i) * k)
  }
  g.computeVertexNormals()
  return g
}

function extrude(shape: THREE.Shape, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 40,
  })
  g.translate(0, 0, -depth / 2)
  return g
}

function makeWheel(outer: 1 | -1, mats: Record<string, THREE.Material>) {
  const wheel = new THREE.Group()

  // Neumático con hombros redondeados
  const pts = [
    [0.235, -0.125],
    [0.3, -0.128],
    [0.33, -0.112],
    [0.343, -0.07],
    [0.345, 0],
    [0.343, 0.07],
    [0.33, 0.112],
    [0.3, 0.128],
    [0.235, 0.125],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const tire = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), mats.tire)
  tire.rotation.x = Math.PI / 2
  tire.castShadow = true
  wheel.add(tire)

  // Llanta y rayos
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.2, 40), mats.rimDark)
  rim.rotation.x = Math.PI / 2
  wheel.add(rim)
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.02, 40), mats.rim)
  face.rotation.x = Math.PI / 2
  face.position.z = outer * 0.1
  wheel.add(face)
  const well = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.025, 40), mats.rimDark)
  well.rotation.x = Math.PI / 2
  well.position.z = outer * 0.106
  wheel.add(well)
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.19, 0.03), mats.rim)
    spoke.geometry.translate(0, 0.095, 0)
    spoke.rotation.z = (i / 5) * Math.PI * 2
    spoke.position.z = outer * 0.112
    wheel.add(spoke)
  }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 24), mats.accent)
  cap.rotation.x = Math.PI / 2
  cap.position.z = outer * 0.125
  wheel.add(cap)
  return wheel
}

/** Cabezal del simulador: base roja fija y plato móvil. */
function makeHead(mats: Record<string, THREE.Material>) {
  const head = new THREE.Group()
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.3, 0.6), mats.machine)
  base.position.y = 0.15
  base.castShadow = true
  base.receiveShadow = true
  head.add(base)
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.035, 0.62), mats.machineDark)
  lid.position.y = 0.315
  head.add(lid)
  const feet = new THREE.BoxGeometry(0.12, 0.03, 0.62)
  for (const x of [-0.3, 0.3]) {
    const f = new THREE.Mesh(feet, mats.steelDark)
    f.position.set(x, 0.015, 0)
    head.add(f)
  }
  // Consola con pantalla en ambos costados
  for (const side of [1, -1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.01), mats.panel)
    panel.position.set(-0.08, 0.16, side * 0.305)
    head.add(panel)
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.08), mats.screen)
    screen.position.set(-0.08, 0.17, side * 0.311)
    if (side < 0) screen.rotation.y = Math.PI
    head.add(screen)
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), mats.led)
    led.position.set(0.22, 0.16, side * 0.305)
    head.add(led)
  }

  const moving = new THREE.Group()
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 24), mats.steel)
  piston.position.y = -0.15
  moving.add(piston)
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.045, 0.5), mats.plate)
  plate.position.y = -0.0225
  plate.castShadow = true
  moving.add(plate)
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.006, 0.5), mats.grip)
  grip.position.y = 0.002
  moving.add(grip)
  moving.position.y = BASE
  head.add(moving)
  return { head, moving }
}

function buildScene() {
  const mats = {
    paint: new THREE.MeshPhysicalMaterial({
      color: 0x1d2d4d,
      metalness: 0.65,
      roughness: 0.32,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0a0f18, metalness: 0.1, roughness: 0.04, clearcoat: 1 }),
    trim: new THREE.MeshStandardMaterial({ color: 0x111418, roughness: 0.55, metalness: 0.2 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xdfe5ee, roughness: 0.15, metalness: 1 }),
    headlight: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xeaf2ff, emissiveIntensity: 1.6 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x7a0b10, emissive: 0xe3242b, emissiveIntensity: 0.9 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.92 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xc9d0da, roughness: 0.22, metalness: 1 }),
    rimDark: new THREE.MeshStandardMaterial({ color: 0x3a414c, roughness: 0.4, metalness: 0.9 }),
    accent: new THREE.MeshStandardMaterial({ color: 0xe3242b, roughness: 0.3, metalness: 0.4 }),
    machine: new THREE.MeshPhysicalMaterial({ color: 0xd61f26, roughness: 0.38, metalness: 0.2, clearcoat: 0.6 }),
    machineDark: new THREE.MeshStandardMaterial({ color: 0xa3161c, roughness: 0.45, metalness: 0.2 }),
    panel: new THREE.MeshStandardMaterial({ color: 0x0b1424, roughness: 0.5 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x2fd3ff, emissiveIntensity: 0.7 }),
    led: new THREE.MeshStandardMaterial({ color: 0xf5c518, emissive: 0xf5c518, emissiveIntensity: 1.4 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb7c0cc, roughness: 0.2, metalness: 1 }),
    steelDark: new THREE.MeshStandardMaterial({ color: 0x2a2f37, roughness: 0.6, metalness: 0.5 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.5, metalness: 0.8 }),
    grip: new THREE.MeshStandardMaterial({ color: 0xf5c518, roughness: 0.6 }),
    wave: new THREE.MeshBasicMaterial({ color: 0xf5c518, transparent: true, depthWrite: false }),
  }

  const root = new THREE.Group() // auto + cabezales, orientado hacia la cámara
  const body = new THREE.Group() // carrocería suspendida

  const lower = new THREE.Mesh(sculpt(extrude(lowerBodyShape(), 1.62, 0.09), 0), mats.paint)
  lower.castShadow = true
  body.add(lower)
  const cabin = new THREE.Mesh(sculpt(extrude(cabinShape(), 1.5, 0.07), 0.22), mats.glass)
  cabin.castShadow = true
  body.add(cabin)
  const roof = new THREE.Mesh(sculpt(extrude(roofShape(), 1.5, 0.05), 0.22), mats.paint)
  roof.castShadow = true
  body.add(roof)

  for (const side of [1, -1]) {
    // Espejo retrovisor
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 12), mats.paint)
    mirror.scale.set(0.9, 0.55, 0.75)
    mirror.position.set(0.92, 1.08, side * 0.86)
    body.add(mirror)
    const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.12), mats.trim)
    mirrorArm.position.set(0.96, 1.04, side * 0.78)
    body.add(mirrorArm)
    // Manillas
    for (const x of [0.3, -0.8]) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.022, 0.02), mats.chrome)
      h.position.set(x, 0.88, side * 0.865)
      body.add(h)
    }
    // Molduras negras de los pasos de rueda y zócalo
    for (const x of [AXLE_X, -AXLE_X]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(ARCH_R + 0.02, 0.03, 8, 40, Math.PI + 0.48), mats.trim)
      arch.rotation.z = -0.24
      arch.position.set(x, WHEEL_R, side * 0.85)
      arch.scale.set(1, 1, 1.6)
      body.add(arch)
    }
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.07, 0.03), mats.trim)
    skirt.position.set(0, 0.27, side * 0.87)
    body.add(skirt)
    // Franja roja Arto en la línea de cintura
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.022, 0.012), mats.accent)
    stripe.position.set(0.02, 0.93, side * 0.862)
    body.add(stripe)
  }

  // Frente: focos rasgados, parrilla, logo y parachoques
  for (const side of [1, -1]) {
    // Faro: carcasa oscura con el foco encendido encima, siguiendo la caída del capó
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.46), mats.glass)
    housing.position.set(2.2, 0.79, side * 0.5)
    housing.rotation.z = -0.62
    housing.rotation.y = side * 0.16
    body.add(housing)
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.36), mats.headlight)
    hl.position.set(2.24, 0.79, side * 0.5)
    hl.rotation.z = -0.62
    hl.rotation.y = side * 0.16
    body.add(hl)
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.3), mats.headlight)
    drl.position.set(2.35, 0.64, side * 0.48)
    drl.rotation.y = side * 0.14
    body.add(drl)
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.42), mats.tail)
    tl.position.set(-2.24, 0.9, side * 0.52)
    body.add(tl)
  }
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 1.0), mats.trim)
  grille.position.set(2.31, 0.5, 0)
  body.add(grille)
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.94), mats.chrome)
    bar.position.set(2.335, 0.43 + i * 0.045, 0)
    body.add(bar)
  }
  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 24), mats.accent)
  badge.rotation.z = Math.PI / 2
  badge.position.set(2.35, 0.64, 0)
  body.add(badge)
  const lip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 1.5), mats.trim)
  lip.position.set(2.24, 0.28, 0)
  body.add(lip)
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 1.5), mats.trim)
  diffuser.position.set(-2.2, 0.3, 0)
  body.add(diffuser)
  root.add(body)

  // Ruedas y cabezales, uno por esquina
  const corners = [
    { x: AXLE_X, z: TRACK_Z, phase: 0 }, // delantera izquierda
    { x: AXLE_X, z: -TRACK_Z, phase: 0.22 }, // delantera derecha
    { x: -AXLE_X, z: TRACK_Z, phase: 0.62 }, // trasera izquierda
    { x: -AXLE_X, z: -TRACK_Z, phase: 0.84 }, // trasera derecha
  ].map((c) => {
    const { head, moving } = makeHead(mats)
    head.position.set(c.x, 0, c.z)
    root.add(head)
    const wheel = makeWheel(c.z > 0 ? 1 : -1, mats)
    wheel.position.set(c.x, BASE + WHEEL_R, c.z)
    root.add(wheel)
    return { ...c, moving, wheel }
  })

  // Ondas de "ruido detectado" junto a la rueda delantera visible
  const waves = [0, 1, 2].map(() => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 8, 48, Math.PI * 0.7), mats.wave.clone())
    root.add(m)
    return m
  })

  return { root, body, corners, waves, mats }
}

/** Movimiento del cabezal: mezcla de baches suaves y uno marcado, en bucle. */
function bump(t: number) {
  const w = Math.PI * 2 * 0.62
  const big = Math.pow(Math.max(0, Math.sin(w * t)), 6) * 0.11
  const ripple = Math.sin(w * 3.1 * t + 0.6) * 0.018 + Math.sin(w * 1.7 * t) * 0.022
  return big + ripple
}

export default function Simulator3D({ onError }: { onError?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      onError?.()
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(26, 4 / 3, 0.1, 100)
    const target = new THREE.Vector3(0, 0.62, 0)

    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 7, 4)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.camera.left = -4
    key.shadow.camera.right = 4
    key.shadow.camera.top = 4
    key.shadow.camera.bottom = -4
    key.shadow.radius = 6
    key.shadow.bias = -0.0005
    scene.add(key)
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8890a0, 0.6))

    // Sombra de contacto sobre un piso invisible
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.22 }))
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    const { root, body, corners, waves, mats } = buildScene()
    // Frente del auto hacia el espectador, girado hacia la izquierda de la pantalla
    root.rotation.y = ROT_Y
    root.position.x = 0.55
    scene.add(root)

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      // Distancia para que el conjunto quepa a lo ancho, también en pantallas angostas
      const vfov = THREE.MathUtils.degToRad(camera.fov)
      const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect)
      const dist = Math.max(2.6 / Math.tan(hfov / 2), 1.45 / Math.tan(vfov / 2))
      camera.position.set(0, target.y + dist * 0.3, dist)
      camera.lookAt(target)
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let visible = false
    let raf = 0
    const clock = new THREE.Clock()
    const lean = new THREE.Vector3()

    const frame = () => {
      raf = requestAnimationFrame(frame)
      const t = clock.getElapsedTime()

      const y = corners.map((c) => bump(t - c.phase))
      corners.forEach((c, i) => {
        c.moving.position.y = BASE + y[i]
        c.wheel.position.y = BASE + WHEEL_R + y[i]
      })
      // La carrocería absorbe parte del movimiento: sube, cabecea e inclina
      const [fl, fr, rl, rr] = y
      const front = (fl + fr) / 2
      const rear = (rl + rr) / 2
      const left = (fl + rl) / 2
      const right = (fr + rr) / 2
      lean.set(
        Math.atan2((left - right) * 0.55, TRACK_Z * 2),
        0,
        Math.atan2((front - rear) * 0.55, AXLE_X * 2),
      )
      body.position.y = BASE + (front + rear) * 0.3 + Math.sin(t * 38) * 0.0015
      body.rotation.x = lean.x
      body.rotation.z = lean.z

      // Ondas que salen de la rueda delantera izquierda (la más cercana)
      const fw = corners[0].wheel.position
      waves.forEach((m, i) => {
        const p = (t * 0.8 + i / 3) % 1
        m.position.set(fw.x + 0.25, fw.y + 0.25, fw.z + 0.42)
        m.quaternion.copy(camera.quaternion)
        m.rotateZ(-0.4)
        m.scale.setScalar(0.7 + p * 1.4)
        ;(m.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.9
      })
      // Pequeño vaivén del conjunto para dar volumen
      root.rotation.y = ROT_Y + Math.sin(t * 0.35) * 0.05

      renderer.render(scene, camera)
    }

    const start = () => {
      if (!raf && visible && !document.hidden) {
        clock.start()
        frame()
      }
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(host)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    // Primer cuadro aunque todavía no esté a la vista
    renderer.render(scene, camera)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose()
      })
      Object.values(mats).forEach((m) => m.dispose())
      waves.forEach((w) => (w.material as THREE.Material).dispose())
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onError])

  return <div ref={hostRef} className="h-full w-full" />
}
