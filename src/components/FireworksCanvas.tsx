import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import { celebrationAudio } from '../audio/celebrationAudio'

export interface FireworksCanvasHandle {
  launchBurst: (clientX?: number, clientY?: number) => void
  launchSalvo: () => void
  triggerMidnightBarrage: () => void
}

interface FireworksCanvasProps {
  motionPaused: boolean
  isMidnightMode: boolean
}

interface Star {
  x: number
  y: number
  radius: number
  phase: number
  speed: number
}

interface ShootingStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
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
>(function FireworksCanvas({ motionPaused, isMidnightMode }, ref) {
  const skyCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null)

  const starsRef = useRef<Star[]>([])
  const shootingStarsRef = useRef<ShootingStar[]>([])
  const bgRocketsRef = useRef<Rocket[]>([])
  const bgParticlesRef = useRef<Particle[]>([])

  const fgRocketsRef = useRef<Rocket[]>([])
  const fgParticlesRef = useRef<Particle[]>([])
  const confettiRef = useRef<ConfettiPiece[]>([])

  const rafRef = useRef<number | null>(null)
  const motionPausedRef = useRef(motionPaused)
  const midnightRef = useRef(isMidnightMode)
  const lastSparklerTimeRef = useRef(0)

  motionPausedRef.current = motionPaused
  midnightRef.current = isMidnightMode

  const spawnBurstInto = (
    particlesTarget: Particle[],
    x: number,
    y: number,
    playAudio: boolean,
    particleScale = 1,
  ) => {
    const patternPick = Math.random()
    const pattern: Rocket['pattern'] =
      patternPick < 0.45 ? 'peony' : patternPick < 0.8 ? 'willow' : 'ring'
    const baseColor = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#F7D060'
    const secondaryColor =
      PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#FAF6EE'

    const count = Math.round((pattern === 'ring' ? 46 : 68) * particleScale)
    for (let i = 0; i < count; i++) {
      const angle =
        pattern === 'ring'
          ? (i / count) * Math.PI * 2
          : Math.random() * Math.PI * 2
      const speed =
        pattern === 'ring'
          ? 3.4 + Math.random() * 0.45
          : pattern === 'willow'
            ? 1.6 + Math.random() * 4.0
            : 1.5 + Math.random() * 4.6

      particlesTarget.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (pattern === 'willow' ? 0.55 : 0),
        alpha: 1,
        decay:
          pattern === 'willow'
            ? 0.009 + Math.random() * 0.006
            : 0.014 + Math.random() * 0.01,
        color: i % 4 === 0 ? secondaryColor : baseColor,
        size: pattern === 'willow' ? 2.2 : 1.8 + Math.random() * 1.5,
        gravity: pattern === 'willow' ? 0.065 : 0.045,
        drag: pattern === 'willow' ? 0.965 : 0.975,
      })
    }

    if (playAudio) {
      celebrationAudio.playFireworkBurst()
    }
  }

  const launchForegroundRocket = (
    targetX?: number,
    targetY?: number,
    playAudio = true,
  ) => {
    const width = window.innerWidth
    const height = window.innerHeight
    const destX = targetX ?? width * (0.16 + Math.random() * 0.68)
    const destY = targetY ?? height * (0.14 + Math.random() * 0.38)

    if (motionPausedRef.current) {
      spawnBurstInto(fgParticlesRef.current, destX, destY, playAudio, 1)
      return
    }

    const startX = destX + (Math.random() - 0.5) * 90
    const startY = height * 0.88
    const travelFrames = 22 + Math.random() * 10

    fgRocketsRef.current.push({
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

  const launchBackgroundRocket = () => {
    const width = window.innerWidth
    const height = window.innerHeight
    const destX = width * (0.1 + Math.random() * 0.8)
    const destY = height * (0.12 + Math.random() * 0.34)
    const startX = destX + (Math.random() - 0.5) * 60
    const startY = height * 0.72
    const travelFrames = 28 + Math.random() * 12

    bgRocketsRef.current.push({
      x: startX,
      y: startY,
      vx: (destX - startX) / travelFrames,
      vy: (destY - startY) / travelFrames,
      targetY: destY,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#F7D060',
      pattern: Math.random() > 0.5 ? 'peony' : 'willow',
    })
  }

  const spawnConfettiShower = (amount = 95) => {
    const width = window.innerWidth
    for (let i = 0; i < amount; i++) {
      confettiRef.current.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 180,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 2.3 + Math.random() * 3.1,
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
      launchForegroundRocket(clientX, clientY, true)
    },
    launchSalvo: () => {
      const w = window.innerWidth
      const h = window.innerHeight
      spawnConfettiShower(45)
      ;[0.24, 0.5, 0.76].forEach((ratio, idx) => {
        window.setTimeout(() => {
          launchForegroundRocket(
            w * ratio,
            h * (0.18 + (idx % 2) * 0.12),
            true,
          )
        }, idx * 140)
      })
    },
    triggerMidnightBarrage: () => {
      celebrationAudio.playMidnightCelebration()
      spawnConfettiShower(110)
      const width = window.innerWidth
      const height = window.innerHeight
      for (let i = 0; i < 7; i++) {
        window.setTimeout(() => {
          launchForegroundRocket(
            width * (0.14 + Math.random() * 0.72),
            height * (0.14 + Math.random() * 0.34),
            i % 2 === 0,
          )
        }, i * 175)
      }
    },
  }))

  useEffect(() => {
    const skyCanvas = skyCanvasRef.current
    const fxCanvas = fxCanvasRef.current
    if (!skyCanvas || !fxCanvas) return
    const skyCtx = skyCanvas.getContext('2d')
    const fxCtx = fxCanvas.getContext('2d')
    if (!skyCtx || !fxCtx) return

    const initStars = (w: number, h: number) => {
      const count = Math.min(150, Math.floor((w * h) / 10000))
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.74,
        radius: 0.65 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
      }))
    }

    const setupCanvasSize = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number) => {
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      setupCanvasSize(skyCanvas, skyCtx, w, h, dpr)
      setupCanvasSize(fxCanvas, fxCtx, w, h, dpr)
      initStars(w, h)
    }

    resize()
    window.addEventListener('resize', resize)

    const renderStaticSky = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      skyCtx.clearRect(0, 0, w, h)
      fxCtx.clearRect(0, 0, w, h)
      starsRef.current.forEach((star) => {
        skyCtx.fillStyle = 'rgba(250, 246, 238, 0.6)'
        skyCtx.beginPath()
        skyCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        skyCtx.fill()
      })
    }

    let ambientTimer = 0
    let shootingTimer = 0

    const stepParticles = (
      ctx: CanvasRenderingContext2D,
      rockets: Rocket[],
      particles: Particle[],
      isForeground: boolean,
    ) => {
      ctx.globalCompositeOperation = 'lighter'

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        if (!r) continue
        r.x += r.vx
        r.y += r.vy
        ctx.fillStyle = r.color
        ctx.beginPath()
        ctx.arc(r.x, r.y, isForeground ? 2.6 : 2.0, 0, Math.PI * 2)
        ctx.fill()

        if (r.y <= r.targetY) {
          spawnBurstInto(particles, r.x, r.y, isForeground, isForeground ? 1 : 0.72)
          rockets.splice(i, 1)
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        if (!p) continue
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.gravity
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.alpha <= 0.02) {
          particles.splice(i, 1)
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
    }

    const frame = () => {
      if (motionPausedRef.current || document.hidden) {
        renderStaticSky()
        rafRef.current = null
        return
      }

      const w = window.innerWidth
      const h = window.innerHeight

      // 1. Ambient Sky Layer (stars, shooting stars, behind-skyline fireworks)
      skyCtx.clearRect(0, 0, w, h)
      starsRef.current.forEach((star) => {
        star.phase += star.speed
        const opacity = 0.28 + ((Math.sin(star.phase) + 1) * 0.5) * 0.62
        skyCtx.fillStyle = `rgba(250, 246, 238, ${opacity.toFixed(2)})`
        skyCtx.beginPath()
        skyCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        skyCtx.fill()
      })

      shootingTimer += 1
      if (shootingTimer >= 260 && shootingStarsRef.current.length < 2) {
        shootingTimer = 0
        shootingStarsRef.current.push({
          x: w * (0.15 + Math.random() * 0.65),
          y: h * (0.06 + Math.random() * 0.22),
          vx: 7 + Math.random() * 4,
          vy: 2.5 + Math.random() * 2,
          life: 0,
          maxLife: 28,
        })
      }

      for (let i = shootingStarsRef.current.length - 1; i >= 0; i--) {
        const s = shootingStarsRef.current[i]
        if (!s) continue
        s.x += s.vx
        s.y += s.vy
        s.life += 1
        const alpha = 1 - s.life / s.maxLife
        if (alpha <= 0) {
          shootingStarsRef.current.splice(i, 1)
          continue
        }
        skyCtx.strokeStyle = `rgba(247, 208, 96, ${alpha.toFixed(2)})`
        skyCtx.lineWidth = 1.6
        skyCtx.beginPath()
        skyCtx.moveTo(s.x, s.y)
        skyCtx.lineTo(s.x - s.vx * 3.5, s.y - s.vy * 3.5)
        skyCtx.stroke()
      }

      ambientTimer += 1
      const interval = midnightRef.current ? 55 : 130
      if (ambientTimer >= interval && bgRocketsRef.current.length < 4) {
        ambientTimer = 0
        launchBackgroundRocket()
      }
      stepParticles(skyCtx, bgRocketsRef.current, bgParticlesRef.current, false)

      // 2. Foreground Celebration Layer (user clicks, button fireworks, confetti, embers)
      fxCtx.clearRect(0, 0, w, h)
      stepParticles(fxCtx, fgRocketsRef.current, fgParticlesRef.current, true)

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

        fxCtx.save()
        fxCtx.translate(c.x, c.y)
        fxCtx.rotate(c.rotation)
        fxCtx.fillStyle = c.color
        fxCtx.globalAlpha = c.alpha
        fxCtx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height)
        fxCtx.restore()
      }

      fxCtx.globalAlpha = 1
      rafRef.current = window.requestAnimationFrame(frame)
    }

    const startOrStopLoop = () => {
      if (motionPausedRef.current || document.hidden) {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current)
          rafRef.current = null
        }
        renderStaticSky()
      } else if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(frame)
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (motionPausedRef.current || e.pointerType !== 'mouse') return
      const now = performance.now()
      if (now - lastSparklerTimeRef.current < 34) return
      lastSparklerTimeRef.current = now

      fgParticlesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.4 + Math.random() * 1.1,
        alpha: 0.78,
        decay: 0.04,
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
    <>
      <canvas
        ref={skyCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <canvas
        ref={fxCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />
    </>
  )
})
