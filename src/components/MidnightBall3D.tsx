import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { celebrationAudio } from '../audio/celebrationAudio'
import { SparklerGlyph } from './Icons'

interface MidnightBall3DProps {
  isDropped: boolean
  motionPaused: boolean
  onCrystalTap: () => void
}

export function MidnightBall3D({
  isDropped,
  motionPaused,
  onCrystalTap,
}: MidnightBall3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const droppedRef = useRef(isDropped)
  const motionPausedRef = useRef(motionPaused)
  const pointerTiltRef = useRef({ x: 0, y: 0 })
  const [webglReady, setWebglReady] = useState(true)

  droppedRef.current = isDropped
  motionPausedRef.current = motionPaused

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglReady(false)
      return
    }

    const width = Math.max(260, container.clientWidth)
    const height = Math.max(280, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.setClearColor(0x000000, 0)
    container.innerHTML = ''
    container.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.35, 6.4)

    // Lighting
    scene.add(new THREE.AmbientLight(0xfff1d0, 0.65))
    const goldLight = new THREE.PointLight(0xf7d060, 22, 18)
    goldLight.position.set(2.4, 2.8, 3.6)
    scene.add(goldLight)

    const roseLight = new THREE.PointLight(0xf472b6, 14, 16)
    roseLight.position.set(-2.6, -1.4, 3.0)
    scene.add(roseLight)

    const amberLight = new THREE.PointLight(0xff9f45, 16, 16)
    amberLight.position.set(0, 1.2, -2.5)
    scene.add(amberLight)

    // Golden Observatory Spire Pole
    const spireGeo = new THREE.CylinderGeometry(0.055, 0.085, 4.6, 16)
    const spireMat = new THREE.MeshStandardMaterial({
      color: 0xd4a63b,
      metalness: 0.85,
      roughness: 0.25,
    })
    const spire = new THREE.Mesh(spireGeo, spireMat)
    spire.position.set(0, 0, -0.1)
    scene.add(spire)

    const finialGeo = new THREE.OctahedronGeometry(0.24, 0)
    const finial = new THREE.Mesh(finialGeo, spireMat)
    finial.position.set(0, 2.35, -0.1)
    scene.add(finial)

    // Crystal Ball Group (moves along Y spire for Midnight Ball Drop)
    const ballGroup = new THREE.Group()
    ballGroup.position.set(0, droppedRef.current ? -0.95 : 0.72, 0)
    scene.add(ballGroup)

    const crystalGeo = new THREE.IcosahedronGeometry(1.12, 1)
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xf7d060,
      emissive: 0x6b4108,
      emissiveIntensity: 0.55,
      metalness: 0.72,
      roughness: 0.18,
      flatShading: true,
    })
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat)
    ballGroup.add(crystalMesh)

    const wireGeo = new THREE.IcosahedronGeometry(1.15, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xfaf6ee,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    ballGroup.add(wireMesh)

    const ringGeo = new THREE.TorusGeometry(1.58, 0.032, 12, 64)
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff9f45,
      emissive: 0x552205,
      metalness: 0.85,
      roughness: 0.22,
    })
    const outerRing = new THREE.Mesh(ringGeo, ringMat)
    outerRing.rotation.x = Math.PI / 2.6
    ballGroup.add(outerRing)

    const secondRingGeo = new THREE.TorusGeometry(1.82, 0.02, 10, 64)
    const secondRingMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0x451232,
      metalness: 0.75,
      roughness: 0.3,
    })
    const secondRing = new THREE.Mesh(secondRingGeo, secondRingMat)
    secondRing.rotation.y = Math.PI / 3
    ballGroup.add(secondRing)

    // Orbiting Starlight Dust
    const starCount = 120
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)
    const palette = [
      new THREE.Color(0xf7d060),
      new THREE.Color(0xff9f45),
      new THREE.Color(0xf472b6),
      new THREE.Color(0xfaf6ee),
    ]
    for (let i = 0; i < starCount; i++) {
      const r = 1.95 + Math.random() * 1.45
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi)
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      const c = palette[i % palette.length]!
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    dustGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const dustMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    })
    const dustPoints = new THREE.Points(dustGeo, dustMat)
    scene.add(dustPoints)

    const timer = new THREE.Timer()
    timer.connect(document)

    const animate = () => {
      timer.update()
      const delta = Math.min(timer.getDelta(), 0.05)

      const targetY = droppedRef.current ? -0.95 : 0.72
      ballGroup.position.y += (targetY - ballGroup.position.y) * 0.08

      const spinSpeed = droppedRef.current ? 0.95 : 0.35
      if (!motionPausedRef.current) {
        crystalMesh.rotation.y += delta * spinSpeed
        crystalMesh.rotation.x += delta * 0.14
        wireMesh.rotation.y += delta * spinSpeed
        wireMesh.rotation.x += delta * 0.14
        outerRing.rotation.z += delta * 0.45
        secondRing.rotation.x -= delta * 0.32
        dustPoints.rotation.y -= delta * 0.12
      }

      ballGroup.rotation.y +=
        (pointerTiltRef.current.x * 0.55 - ballGroup.rotation.y) * 0.08
      ballGroup.rotation.x +=
        (pointerTiltRef.current.y * 0.35 - ballGroup.rotation.x) * 0.08

      crystalMat.emissiveIntensity = droppedRef.current ? 1.05 : 0.55
      renderer.render(scene, camera)
    }

    renderer.setAnimationLoop(animate)

    const handleResize = () => {
      if (!container) return
      const w = Math.max(260, container.clientWidth)
      const h = Math.max(280, container.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.setAnimationLoop(null)
      timer.dispose()
      spireGeo.dispose()
      spireMat.dispose()
      finialGeo.dispose()
      crystalGeo.dispose()
      crystalMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      secondRingGeo.dispose()
      secondRingMat.dispose()
      dustGeo.dispose()
      dustMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerTiltRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    }
  }

  const handlePointerLeave = () => {
    pointerTiltRef.current = { x: 0, y: 0 }
  }

  if (!webglReady) {
    return (
      <div className="flex h-72 w-full flex-col items-center justify-center rounded-xl border border-[#F7D060]/30 bg-[#070B19]/80 text-center sm:h-80">
        <SparklerGlyph className="h-12 w-12 text-[#F7D060]" />
        <p className="font-display mt-3 text-2xl italic text-[#F7D060]">
          Midnight Crystal Sphere
        </p>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => {
        celebrationAudio.playCrystalDrop()
        onCrystalTap()
      }}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D Midnight Crystal Ball. Click or press Enter to chime and launch a sky burst."
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          celebrationAudio.playCrystalDrop()
          onCrystalTap()
        }
      }}
      className="h-72 w-full cursor-pointer rounded-xl sm:h-80"
    />
  )
}
