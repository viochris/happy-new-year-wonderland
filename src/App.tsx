import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  celebrationAudio,
  type AudioStateSnapshot,
  type MusicTrackId,
} from './audio/celebrationAudio'
import {
  FireworksCanvas,
  type FireworksCanvasHandle,
} from './components/FireworksCanvas'
import { EntranceCurtain } from './components/EntranceCurtain'
import { HeroCountdown } from './components/HeroCountdown'
import { CelebrationFriends } from './components/CelebrationFriends'
import { WishingLanterns } from './components/WishingLanterns'
import { CardMaker } from './components/CardMaker'
import { AudioMotionController } from './components/AudioMotionController'
import { getUpcomingNewYearTarget } from './utils/countdown'
import { parseGreetingParams, type GreetingCardData } from './utils/cardParams'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function prefersReducedMotionInitial(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const fireworksRef = useRef<FireworksCanvasHandle | null>(null)

  const target = useMemo(() => getUpcomingNewYearTarget(), [])
  const [sharedGreeting, setSharedGreeting] = useState<GreetingCardData>(() =>
    parseGreetingParams(window.location.search),
  )

  const [hasEntered, setHasEntered] = useState(false)
  const [isMidnightPreview, setIsMidnightPreview] = useState(target.isNewYearDay)
  const [motionPaused, setMotionPaused] = useState(prefersReducedMotionInitial)
  const [audioState, setAudioState] = useState<AudioStateSnapshot>(() =>
    celebrationAudio.getSnapshot(),
  )

  useEffect(() => {
    return celebrationAudio.subscribe(setAudioState)
  }, [])

  // Purposeful section choreography respecting prefers-reduced-motion
  useGSAP(
    () => {
      if (!hasEntered || motionPaused) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })

        gsap.utils.toArray<HTMLElement>('main > section').forEach((section) => {
          gsap.from(section, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef, dependencies: [hasEntered, motionPaused] },
  )

  const handleEnterWithMusic = () => {
    setHasEntered(true)
    celebrationAudio.unlockAndStartMusic()
    window.setTimeout(() => {
      fireworksRef.current?.launchBurst()
    }, 180)
  }

  const handleEnterQuietly = () => {
    setHasEntered(true)
  }

  const handleToggleMidnightPreview = () => {
    setIsMidnightPreview((prev) => {
      const next = !prev
      if (next) {
        fireworksRef.current?.triggerMidnightBarrage()
      }
      return next
    })
  }

  const handleSkyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasEntered) return
    const targetEl = e.target as HTMLElement | null
    if (!targetEl) return
    if (
      targetEl.closest(
        'button, a, input, textarea, select, label, [role="dialog"], [role="button"], aside',
      )
    ) {
      return
    }
    fireworksRef.current?.launchBurst(e.clientX, e.clientY)
  }

  return (
    <div
      ref={rootRef}
      onClick={handleSkyClick}
      className={`relative min-h-screen overflow-x-hidden bg-[#070B19] text-[#FAF6EE] ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      <FireworksCanvas
        ref={fireworksRef}
        motionPaused={motionPaused}
        isMidnightMode={isMidnightPreview}
      />

      {!hasEntered && (
        <EntranceCurtain
          upcomingYear={target.year}
          sharedGreeting={sharedGreeting}
          onEnterWithMusic={handleEnterWithMusic}
          onEnterQuietly={handleEnterQuietly}
        />
      )}

      <HeroCountdown
        target={target}
        isMidnightMode={isMidnightPreview}
        onToggleMidnightPreview={handleToggleMidnightPreview}
        onLaunchSkyBurst={() => fireworksRef.current?.launchBurst()}
        sharedGreeting={sharedGreeting}
        onDismissSharedBanner={() =>
          setSharedGreeting((prev) => ({ ...prev, hasCustomParams: false }))
        }
      />

      <main className="relative z-10 pb-20">
        <CelebrationFriends
          motionPaused={motionPaused}
          onMascotCelebration={(x, y) => fireworksRef.current?.launchBurst(x, y)}
        />

        <WishingLanterns
          motionPaused={motionPaused}
          onLanternBurst={() => fireworksRef.current?.launchBurst()}
        />

        <CardMaker
          upcomingYear={target.year}
          motionPaused={motionPaused}
          onApplyPreviewGreeting={(card) => {
            setSharedGreeting(card)
            setIsMidnightPreview(true)
            fireworksRef.current?.triggerMidnightBarrage()
          }}
        />
      </main>

      <footer className="relative z-10 border-t border-[#FAF6EE]/10 bg-[#070B19]/90 px-5 pb-24 pt-10 text-center sm:px-8 sm:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-[#CBD5E8]">
            Wishing you light, peace, and bright company in {target.year}. Music: Auld
            Lang Syne (Music Box synth and Wikimedia Commons archive).
          </p>
          <a
            href="#sky"
            className="inline-flex min-h-11 items-center rounded-xl border border-[#F7D060]/40 px-4 py-2 text-sm font-medium text-[#F7D060] hover:border-[#F7D060] hover:bg-[#F7D060] hover:text-[#070B19]"
          >
            Back to the Midnight Sky
          </a>
        </div>
      </footer>

      {hasEntered && (
        <AudioMotionController
          audioState={audioState}
          motionPaused={motionPaused}
          onToggleMusic={() => celebrationAudio.toggleMusic()}
          onSwitchTrack={(track: MusicTrackId) => {
            void celebrationAudio.switchTrack(track)
          }}
          onToggleSfx={() => celebrationAudio.toggleSfx()}
          onToggleMute={() => celebrationAudio.toggleMute()}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />
      )}
    </div>
  )
}

export default App
