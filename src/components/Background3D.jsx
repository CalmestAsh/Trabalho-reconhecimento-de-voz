import { useMemo, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { vertexShader, fragmentShader } from './shaders/spaceBg.js'
import { fleckVert, fleckFrag } from './shaders/flecks.js'

const lerp = (a, b, t) => a + (b - a) * t
function lerpVec(out, target, t) {
  out[0] = lerp(out[0], target[0], t)
  out[1] = lerp(out[1], target[1], t)
  out[2] = lerp(out[2], target[2], t)
}

const mouse = { x: 0, y: 0 }
// shared, eased drift direction (tx/ty = per-slide target, x/y = current)
const drift = { tx: 0.1, ty: -0.05, x: 0.1, y: -0.05 }

if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
  })
}

// ---- Camera-locked nebula backdrop (always fills the view) ----
function Nebula({ target }) {
  const { size } = useThree()
  const mesh = useRef()
  const flow = useRef(new THREE.Vector2(0, 0))

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: target.intensity },
      uSpeed: { value: target.speed },
      uNoiseScale: { value: target.noiseScale },
      uColorA: { value: new THREE.Color(...target.colorA) },
      uColorB: { value: new THREE.Color(...target.colorB) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uFlow: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const dist = 5
  const h = 2 * dist * Math.tan((60 * Math.PI) / 180 / 2)
  const w = h * (size.width / size.height)
  const fwd = useRef(new THREE.Vector3())

  const tgt = useRef(target)
  useEffect(() => {
    tgt.current = target
  }, [target])

  useFrame((state, delta) => {
    // keep the plane locked in front of the camera as a full-screen backdrop
    if (mesh.current) {
      const cam = state.camera
      mesh.current.quaternion.copy(cam.quaternion)
      fwd.current.set(0, 0, -1).applyQuaternion(cam.quaternion)
      mesh.current.position.copy(cam.position).addScaledVector(fwd.current, dist)
    }

    const u = uniforms
    u.uTime.value += delta
    const k = 1 - Math.pow(0.001, delta)
    const t = tgt.current
    u.uIntensity.value = lerp(u.uIntensity.value, t.intensity, k)
    u.uSpeed.value = lerp(u.uSpeed.value, t.speed, k)
    u.uNoiseScale.value = lerp(u.uNoiseScale.value, t.noiseScale, k)

    const ca = u.uColorA.value
    const cb = u.uColorB.value
    const arrA = [ca.r, ca.g, ca.b]
    const arrB = [cb.r, cb.g, cb.b]
    lerpVec(arrA, t.colorA, k)
    lerpVec(arrB, t.colorB, k)
    ca.setRGB(arrA[0], arrA[1], arrA[2])
    cb.setRGB(arrB[0], arrB[1], arrB[2])

    u.uMouse.value.x = lerp(u.uMouse.value.x, mouse.x, 0.04)
    u.uMouse.value.y = lerp(u.uMouse.value.y, mouse.y, 0.04)

    // ease the shared drift direction; accumulate the nebula pan
    drift.x = lerp(drift.x, drift.tx, 0.9 * k)
    drift.y = lerp(drift.y, drift.ty, 0.9 * k)
    flow.current.x += drift.x * delta * 0.05
    flow.current.y += drift.y * delta * 0.05
    u.uFlow.value.copy(flow.current)
  })

  return (
    <mesh ref={mesh} scale={[w * 1.3, h * 1.3, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}

// ---- Camera rig: pans + zooms per slide, with gentle mouse parallax ----
function CameraRig({ camZ }) {
  useFrame((state, delta) => {
    const k = 1 - Math.pow(0.03, delta) // ~0.7s glide
    const cam = state.camera
    const px = drift.x * 1.2 + mouse.x * 0.35
    const py = drift.y * 1.2 + mouse.y * 0.28
    cam.position.x = lerp(cam.position.x, px, k)
    cam.position.y = lerp(cam.position.y, py, k)
    cam.position.z = lerp(cam.position.z, camZ, k)
    cam.lookAt(0, 0, 0)
  })
  return null
}

// ---- Fine drifting dust that pans in the shared direction and wraps ----
function DriftField({ count, spread, size, color, opacity, speed }) {
  const ref = useRef()
  const hx = spread[0]
  const hy = spread[1]

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * hx * 2
      arr[i * 3 + 1] = (Math.random() - 0.5) * hy * 2
      arr[i * 3 + 2] = spread[2] + (Math.random() - 0.5) * 2
    }
    return arr
  }, [count, hx, hy])

  useFrame((state, delta) => {
    const geo = ref.current?.geometry
    if (!geo) return
    const a = geo.attributes.position.array
    const dx = drift.x * speed * delta
    const dy = drift.y * speed * delta
    for (let i = 0; i < count; i++) {
      let x = a[i * 3] + dx
      let y = a[i * 3 + 1] + dy
      if (x > hx) x -= hx * 2
      else if (x < -hx) x += hx * 2
      if (y > hy) y -= hy * 2
      else if (y < -hy) y += hy * 2
      a[i * 3] = x
      a[i * 3 + 1] = y
    }
    geo.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ---- Sparse glowing flecks with varied per-particle size + twinkle ----
function Flecks({ count = 26 }) {
  const ref = useRef()
  const hx = 9
  const hy = 5.5

  const { positions, sizes, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const phases = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * hx * 2
      positions[i * 3 + 1] = (Math.random() - 0.5) * hy * 2
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3 + 0.5
      // most small, a rare few large (cubic falloff)
      sizes[i] = 0.05 + Math.pow(Math.random(), 3) * 0.55
      phases[i] = Math.random() * Math.PI * 2
    }
    return { positions, sizes, phases }
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScale: { value: 230 },
      uColor: { value: new THREE.Color('#dcecff') },
      uOpacity: { value: 0.75 },
    }),
    []
  )

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime
    const geo = ref.current?.geometry
    if (!geo) return
    const a = geo.attributes.position.array
    const dx = drift.x * 1.25 * delta
    const dy = drift.y * 1.25 * delta
    for (let i = 0; i < count; i++) {
      let x = a[i * 3] + dx
      let y = a[i * 3 + 1] + dy
      if (x > hx) x -= hx * 2
      else if (x < -hx) x += hx * 2
      if (y > hy) y -= hy * 2
      else if (y < -hy) y += hy * 2
      a[i * 3] = x
      a[i * 3 + 1] = y
    }
    geo.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={count} array={phases} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={fleckVert}
        fragmentShader={fleckFrag}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function Background3D({ target, drift: driftDir }) {
  useEffect(() => {
    if (driftDir) {
      drift.tx = driftDir[0]
      drift.ty = driftDir[1]
    }
  }, [driftDir])

  return (
    <div className="bg-canvas">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#04060f']} />
        <Nebula target={target} />
        <CameraRig camZ={target.cameraZ ?? 6} />
        <DriftField count={1000} spread={[9, 5.5, -2]} size={0.022} color="#bfe0ff" opacity={0.5} speed={0.6} />
        <Flecks count={26} />
        <EffectComposer>
          <Bloom intensity={0.5} luminanceThreshold={0.6} luminanceSmoothing={0.4} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
