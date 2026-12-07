import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import { celebrationAudio } from '../audio/celebrationAudio'

export interface FireworksCanvasHandle {
  launchBurst: (clientX?: number, clientY?: number) => void
  triggerMidnightBarrage: () => void
}

interface FireworksCanvasProps {
  motionPaused: boolean
  isMidnightMode: boolean
  festiveSky?: boolean
}

interface Star {
  x: number
  y: number
  radius: number
  phase: number
  speed: number
}

interface Rocket {
  x: number
  y: number
  vx: number
  vy: number
  targetY: number
  color: string
  pattern: 'peony' | 'willow' | 'ring'
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  decay: number
  color: string
  size: number
  gravity: number
  drag: number
}

interface ConfettiPiece {
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  vRot: number
  width: number
  height: number
  color: string
  alpha: number
}

const PALETTE = ['#F7D060', '#FF9F45', '#F472B6', '#FAF6EE']

export const FireworksCanvas = forwardRef<
  FireworksCanvasHandle,
  FireworksCanvasProps
>(function FireworksCanvas({ motionPaused, isMidnightMode, festiveSky = true }, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const starsRef = useRef<Star[]>([])
  const rocketsRef = useRef<Rocket[]>([])
  const particlesRef = useRef<Particle[]>([])
  const confettiRef = useRef<ConfettiPiece[]>([])
  const rafRef = useRef<number | null>(null)
  const motionPausedRef = useRef(motionPaused)
  const midnightRef = useRef(isMidnightMode)
  const festiveSkyRef = useRef(festiveSky)
  const lastSparklerTimeRef = useRef(0)

  motionPausedRef.current = motionPaused
  midnightRef.current = isMidnightMode
  festiveSkyRef.current = festiveSky

  const spawnBurstAt = (x: number, y: number, playAudio = true) => {
    const patternPick = Math.random()
    const pattern: Rocket['pattern'] =
      patternPick < 0.45 ? 'peony' : patternPick < 0.8 ? 'willow' : 'ring'
    const baseColor = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#F7D060'
    const secondaryColor = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#FAF6EE'

    const count = pattern === 'ring' ? 44 : 64
    for (let i = 0; i < count; i++) {
      const angle =
        pattern === 'ring'
          ? (i / count) * Math.PI * 2
          : Math.random() * Math.PI * 2
      const speed =
        pattern === 'ring'
          ? 3.2 + Math.random() * 0.4
          : pattern === 'willow'
            ? 1.5 + Math.random() * 3.8
            : 1.4 + Math.random() * 4.4

      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (pattern === 'willow' ? 0.5 : 0),
        alpha: 1,
        decay: pattern === 'willow' ? 0.008 + Math.random() * 0.006 : 0.013 + Math.random() * 0.01,
        color: i % 4 === 0 ? secondaryColor : baseColor,
        size: pattern === 'willow' ? 2.1 : 1.7 + Math.random() * 1.4,
        gravity: pattern === 'willow' ? 0.065 : 0.045,
        drag: pattern === 'willow' ? 0.965 : 0.975,
      })
    }

    if (playAudio) {
      celebrationAudio.playFireworkBurst()
    }
  }

  const launchRocketToward = (targetX?: number, targetY?: number, playAudio = true) => {
    const width = window.innerWidth
    const height = window.innerHeight
    const destX = targetX ?? width * (0.18 + Math.random() * 0.64)
    const destY = targetY ?? height * (0.14 + Math.random() * 0.36)

    if (motionPausedRef.current) {
      spawnBurstAt(destX, destY, playAudio)
      return
    }

    const startX = destX + (Math.random() - 0.5) * 90
    const startY = height * 0.92
    const travelFrames = 26 + Math.random() * 12

    rocketsRef.current.push({
      x: startX,
      y: startY,
      vx: (destX - startX) / travelFrames,
      vy: (destY - startY) / travelFrames,
      targetY: destY,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#F7D060',
      pattern: Math.random() > 0.5 ? 'peony' : 'willow',
    })

    if (playAudio) {
      celebrationAudio.playFireworkLaunch()
    }
  }

  const spawnConfettiShower = (amount = 85) => {
    const width = window.innerWidth
    for (let i = 0; i < amount; i++) {
      confettiRef.current.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 180,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 2.2 + Math.random() * 3.1,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        width: 6 + Math.random() * 6,
        height: 4 + Math.random() * 4,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#F7D060',
        alpha: 0.95,
      })
    }
  }

  useImperativeHandle(ref, () => ({
    launchBurst: (clientX?: number, clientY?: number) => {
      launchRocketToward(clientX, clientY, true)
    },
    triggerMidnightBarrage: () => {
      celebrationAudio.playMidnightCelebration()
      spawnConfettiShower(95)
      const width = window.innerWidth
      const height = window.innerHeight
      for (let i = 0; i < 6; i++) {
        window.setTimeout(() => {
          launchRocketToward(
            width * (0.15 + Math.random() * 0.7),
            height * (0.14 + Math.random() * 0.34),
            i % 2 === 0,
          )
        }, i * 190)
      }
    },
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const initStars = (w: number, h: number) => {
      const count = Math.min(110, Math.floor((w * h) / 14000))
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.78,
        radius: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initStars(w, h)
    }

    resize()
    window.addEventListener('resize', resize)

    const renderStaticFrame = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)
      starsRef.current.forEach((star) => {
        ctx.fillStyle = 'rgba(250, 246, 238, 0.55)'
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    let ambientTimer = 0

    const frame = () => {
      if (motionPausedRef.current || document.hidden) {
        renderStaticFrame()
        rafRef.current = null
        return
      }

      const w = window.innerWidth
      const h = window.innerHeight

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = 'rgba(7, 11, 25, 0.24)'
      ctx.fillRect(0, 0, w, h)

      // Twinkling night sky stars
      starsRef.current.forEach((star) => {
        star.phase += star.speed
        const opacity = 0.28 + ((Math.sin(star.phase) + 1) * 0.5) * 0.55
        ctx.fillStyle = `rgba(250, 246, 238, ${opacity.toFixed(2)})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Ambient gentle fireworks in Midnight / Festive Mode
      ambientTimer += 1
      const interval = midnightRef.current
        ? 65
        : festiveSkyRef.current
          ? 145
          : 280
      if (ambientTimer >= interval && rocketsRef.current.length < 4) {
        ambientTimer = 0
        launchRocketToward(undefined, undefined, false)
      }

      ctx.globalCompositeOperation = 'lighter'

      // Update rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const rocket = rocketsRef.current[i]
        if (!rocket) continue
        rocket.x += rocket.vx
        rocket.y += rocket.vy

        ctx.fillStyle = rocket.color
        ctx.beginPath()
        ctx.arc(rocket.x, rocket.y, 2.2, 0, Math.PI * 2)
        ctx.fill()

        if (rocket.y <= rocket.targetY) {
          spawnBurstAt(rocket.x, rocket.y, false)
          rocketsRef.current.splice(i, 1)
        }
      }

      // Update firework particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i]
        if (!p) continue
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.gravity
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.alpha <= 0.02) {
          particlesRef.current.splice(i, 1)
          continue
        }

        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'

      // Update champagne confetti
      for (let i = confettiRef.current.length - 1; i >= 0; i--) {
        const c = confettiRef.current[i]
        if (!c) continue
        c.x += c.vx + Math.sin(c.y * 0.03) * 0.45
        c.y += c.vy
        c.rotation += c.vRot
        if (c.y > h + 24) {
          confettiRef.current.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(c.x, c.y)
        ctx.rotate(c.rotation)
        ctx.fillStyle = c.color
        ctx.globalAlpha = c.alpha
        ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height)
        ctx.restore()
      }

      ctx.globalAlpha = 1
      rafRef.current = window.requestAnimationFrame(frame)
    }

    const startOrStopLoop = () => {
      if (motionPausedRef.current || document.hidden) {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current)
          rafRef.current = null
        }
        renderStaticFrame()
      } else if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(frame)
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (motionPausedRef.current || e.pointerType !== 'mouse') return
      const now = performance.now()
      if (now - lastSparklerTimeRef.current < 34) return
      lastSparklerTimeRef.current = now

      particlesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.4 + Math.random() * 1.1,
        alpha: 0.78,
        decay: 0.038,
        color: Math.random() > 0.35 ? '#F7D060' : '#FF9F45',
        size: 1.5,
        gravity: 0.035,
        drag: 0.96,
      })
    }

    const handleVisibility = () => startOrStopLoop()

    startOrStopLoop()
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('visibilitychange', handleVisibility)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [motionPaused])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
})
