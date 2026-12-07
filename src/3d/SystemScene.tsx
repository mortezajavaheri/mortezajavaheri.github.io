import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { MathUtils, Vector3, type Group, type PointLight } from 'three'
import type { SystemEdge, SystemNode } from '@/types/content'
import type { DeviceTier } from '@/hooks/useDeviceTier'
import { Core } from './Core'
import { Connections, type Link } from './Connections'
import { Particles } from './Particles'
import { SystemNodeMesh } from './SystemNodeMesh'
import { motionConfig, quality, sceneColors } from './config'
import { basePositions } from './layout'

export interface SystemSceneProps {
  nodes: SystemNode[]
  edges: SystemEdge[]
  activeId: string | null
  pinnedId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string | null) => void
  tier: DeviceTier
  /** Decorative motion off: scene renders on demand only. */
  reducedMotion: boolean
  /** False when the scene is scrolled out of view — the render loop stops. */
  running: boolean
  /** Shift the system aside to leave room for hero copy. */
  align: 'center' | 'left' | 'right'
}

/** World units kept free around the outermost nodes (labels need room). */
const FIT_MARGIN = 0.9
const DRAG_SENSITIVITY = 0.006
const PITCH_LIMIT = 0.9
const CAMERA = new Vector3(0, 0.8, 7.6)

/**
 * Cursor position over the whole hero (not just empty canvas) plus click-drag orbit
 * with momentum. Touch drags orbit horizontally; vertical swipes still scroll the page.
 */
function usePointerOrbit(animate: boolean) {
  const gl = useThree((s) => s.gl)
  const invalidate = useThree((s) => s.invalidate)
  const orbit = useRef({ dragging: false, x: 0, y: 0, px: 0, py: 0, yaw: 0, pitch: 0, spin: 0 })

  useEffect(() => {
    const el = gl.domElement
    const o = orbit.current
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      // Stops the drag from selecting the page text it passes over.
      if (e.pointerType === 'mouse') e.preventDefault()
      Object.assign(o, { dragging: true, x: e.clientX, y: e.clientY, spin: 0 })
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        const rect = el.getBoundingClientRect()
        o.px = MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1)
        o.py = MathUtils.clamp(1 - ((e.clientY - rect.top) / rect.height) * 2, -1, 1)
      }
      if (!o.dragging) return
      o.spin = (e.clientX - o.x) * DRAG_SENSITIVITY
      o.yaw += o.spin
      o.pitch = MathUtils.clamp(o.pitch + (e.clientY - o.y) * DRAG_SENSITIVITY, -PITCH_LIMIT, PITCH_LIMIT)
      o.x = e.clientX
      o.y = e.clientY
      invalidate()
    }
    const up = () => {
      o.dragging = false
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [gl, invalidate])

  // Momentum after letting go of a drag.
  useFrame((_, dt) => {
    const o = orbit.current
    if (o.dragging || !animate) return
    o.yaw += o.spin
    o.spin = MathUtils.damp(o.spin, 0, 4, dt)
  })

  return orbit
}

/** A light that travels with the cursor, so nearby geometry reacts to it. */
function CursorLight({ orbit }: { orbit: RefObject<{ px: number; py: number }> }) {
  const light = useRef<PointLight>(null)
  useFrame((state, dt) => {
    const l = light.current
    if (!l) return
    const { width, height } = state.viewport
    l.position.x = MathUtils.damp(l.position.x, (orbit.current.px * width) / 2, 8, dt)
    l.position.y = MathUtils.damp(l.position.y, (orbit.current.py * height) / 2, 8, dt)
  })
  return <pointLight ref={light} position={[0, 0, 2.4]} color="#9fc0ff" intensity={9} distance={6} decay={2} />
}

function SystemGraph({ nodes, edges, activeId, pinnedId, onHover, onSelect, tier, reducedMotion, align }: SystemSceneProps) {
  const tilt = useRef<Group>(null)
  const spin = useRef<Group>(null)
  const viewportWidth = useThree((s) => s.viewport.width)
  const q = quality[tier]
  const animate = !reducedMotion
  const orbit = usePointerOrbit(animate)

  // Labels mount a moment after the canvas: a drei <Html> created before R3F has connected
  // its event target gets re-created, and the first one ends up permanently empty.
  const [labelsReady, setLabelsReady] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setLabelsReady(true), 150)
    return () => window.clearTimeout(id)
  }, [])

  const bases = useMemo(() => basePositions(nodes.length, q.orbitRadius), [nodes.length, q.orbitRadius])

  const links = useMemo<Link[]>(() => {
    const index = new Map(nodes.map((n, i) => [n.id, i]))
    const spokes: Link[] = nodes.map((_, i) => [-1, i] as const)
    const between = edges
      .map(([a, b]) => [index.get(a), index.get(b)] as const)
      .filter((l): l is readonly [number, number] => l[0] !== undefined && l[1] !== undefined)
    return [...spokes, ...between]
  }, [nodes, edges])

  const activeIndex = activeId ? nodes.findIndex((n) => n.id === activeId) : -1

  // Keep the system clear of the hero copy on wide screens; shrink it to fit narrow ones.
  const shift = Math.min(viewportWidth * 0.17, 3.2)
  const offsetX = align === 'center' ? 0 : align === 'right' ? shift : -shift
  const fit = Math.min(1, viewportWidth / ((q.orbitRadius + FIT_MARGIN) * 2))

  useFrame((state, dt) => {
    if (spin.current && animate && activeId === null) spin.current.rotation.y += dt * motionConfig.graphSpin
    const o = orbit.current
    // Cursor-follow is ambient motion, so it is off when motion is reduced; dragging still works.
    const px = animate ? o.px : 0
    const py = animate ? o.py : 0
    if (tilt.current) {
      const tx = -py * motionConfig.pointerPitch + o.pitch
      const ty = px * motionConfig.pointerYaw + o.yaw
      const speed = animate ? 4 : 1000
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, tx, speed, dt)
      tilt.current.rotation.y = MathUtils.damp(tilt.current.rotation.y, ty, speed, dt)
      tilt.current.position.x = MathUtils.damp(tilt.current.position.x, offsetX, 4, dt)
    }
    const camera = state.camera
    camera.position.x = MathUtils.damp(camera.position.x, CAMERA.x - px * motionConfig.cameraSway, 3, dt)
    camera.position.y = MathUtils.damp(camera.position.y, CAMERA.y - py * motionConfig.cameraSway * 0.6, 3, dt)
    camera.lookAt(0, 0, 0)
  })

  return (
    <>
    <group ref={tilt} position={[offsetX, 0, 0]} scale={fit}>
      <group ref={spin} rotation={[0.12, 0.4, 0]}>
        <Core animate={animate} />
        <Connections
          bases={bases}
          links={links}
          activeIndex={activeIndex >= 0 ? activeIndex : null}
          packetsPerLink={q.packetsPerEdge}
          animate={animate}
        />
        {nodes.map((node, i) => (
          <SystemNodeMesh
            key={node.id}
            node={node}
            index={i}
            base={bases[i]!}
            radius={q.nodeRadius}
            orbitRadius={q.orbitRadius}
            active={activeId === node.id}
            pinned={pinnedId === node.id}
            dimmed={activeId !== null && activeId !== node.id}
            animate={animate}
            showLabel={labelsReady}
            onHover={onHover}
            onSelect={(id) => onSelect(pinnedId === id ? null : id)}
          />
        ))}
      </group>
      <Particles count={q.particles} animate={animate} />
      {/* A floor gives the rotation a horizon to read against. */}
      <gridHelper args={[24, 24, sceneColors.line, sceneColors.line]} position={[0, -2.4, 0]} material-transparent material-opacity={0.18} material-depthWrite={false} />
    </group>
    {animate && <CursorLight orbit={orbit} />}
    </>
  )
}

/** Hero 3D system. Default export so it can be lazy-loaded. */
export default function SystemScene(props: SystemSceneProps) {
  const q = quality[props.tier]
  const [dpr, setDpr] = useState(q.dpr[1])

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: CAMERA.toArray(), fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: q.antialias, alpha: true, powerPreference: 'high-performance' }}
      frameloop={!props.running ? 'never' : props.reducedMotion ? 'demand' : 'always'}
      onPointerMissed={() => props.onSelect(null)}
      style={{ touchAction: 'pan-y' }}
    >
      <PerformanceMonitor
        bounds={() => [40, 58]}
        onDecline={() => setDpr(q.dpr[0])}
        onIncline={() => setDpr(q.dpr[1])}
        flipflops={3}
      />
      <fog attach="fog" args={['#060709', 7, 17]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 6]} intensity={0.8} color="#cfe0ff" />
      <SystemGraph {...props} />
    </Canvas>
  )
}
