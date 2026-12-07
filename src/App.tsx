import { useEffect, useMemo, useRef, useState } from 'react'
import {
  celebrationAudio,
  type AudioStateSnapshot,
} from './audio/celebrationAudio'
import {
  FireworksCanvas,
  type FireworksCanvasHandle,
} from './components/FireworksCanvas'
import { GalaDecorations } from './components/GalaDecorations'
import { EntranceCurtain } from './components/EntranceCurtain'
import { GalaTopBar, type StageId } from './components/GalaTopBar'
import { StageObservatory } from './components/StageObservatory'
import { StageLanterns } from './components/StageLanterns'
import { StageLounge } from './components/StageLounge'
import { StageKeepsake } from './components/StageKeepsake'
import { EditCardModal } from './components/EditCardModal'
import { getUpcomingNewYearTarget } from './utils/countdown'
import { parseGreetingParams, type GreetingCardData } from './utils/cardParams'

function prefersReducedMotionInitial(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function App() {
  const fireworksRef = useRef<FireworksCanvasHandle | null>(null)

  const target = useMemo(() => getUpcomingNewYearTarget(), [])
  const [sharedGreeting, setSharedGreeting] = useState<GreetingCardData>(() =>
    parseGreetingParams(window.location.search),
  )

  const [hasEntered, setHasEntered] = useState(false)
  const [activeStage, setActiveStage] = useState<StageId>('observatory')
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isMidnightPreview, setIsMidnightPreview] = useState(target.isNewYearDay)
  const [festiveSky, setFestiveSky] = useState(true)
  const [motionPaused, setMotionPaused] = useState(prefersReducedMotionInitial)
  const [audioState, setAudioState] = useState<AudioStateSnapshot>(() =>
    celebrationAudio.getSnapshot(),
  )

  useEffect(() => {
    return celebrationAudio.subscribe(setAudioState)
  }, [])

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
    if (!hasEntered || isEditModalOpen) return
    const targetEl = e.target as HTMLElement | null
    if (!targetEl) return
    if (
      targetEl.closest(
        'button, a, input, textarea, select, label, [role="dialog"], [role="button"], [role="tab"], nav, form',
      )
    ) {
      return
    }
    fireworksRef.current?.launchBurst(e.clientX, e.clientY)
  }

  return (
    <div
      onClick={handleSkyClick}
      className={`gala-backdrop relative flex min-h-screen flex-col justify-between overflow-x-hidden text-[#FAF6EE] ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      <FireworksCanvas
        ref={fireworksRef}
        motionPaused={motionPaused}
        isMidnightMode={isMidnightPreview}
        festiveSky={festiveSky}
      />

      <GalaDecorations
        onBulbChime={(idx) => {
          const x = ((idx + 0.5) / 12) * window.innerWidth
          fireworksRef.current?.launchBurst(x, window.innerHeight * 0.22)
        }}
      />

      {!hasEntered && (
        <EntranceCurtain
          upcomingYear={target.year}
          sharedGreeting={sharedGreeting}
          onEnterWithMusic={handleEnterWithMusic}
          onEnterQuietly={handleEnterQuietly}
        />
      )}

      <div>
        <GalaTopBar
          activeStage={activeStage}
          onSelectStage={(stage) => {
            setActiveStage(stage)
            window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' })
          }}
          onOpenEditCard={() => setIsEditModalOpen(true)}
          audioState={audioState}
          festiveSky={festiveSky}
          motionPaused={motionPaused}
          onToggleMusic={() => celebrationAudio.toggleMusic()}
          onCycleTrack={() => celebrationAudio.cycleTrack()}
          onToggleFestiveSky={() => setFestiveSky((prev) => !prev)}
          onToggleMute={() => celebrationAudio.toggleMute()}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />

        <main className="relative z-10">
          {activeStage === 'observatory' && (
            <StageObservatory
              target={target}
              isMidnightMode={isMidnightPreview}
              motionPaused={motionPaused}
              sharedGreeting={sharedGreeting}
              onToggleMidnightPreview={handleToggleMidnightPreview}
              onLaunchSkyBurst={() => fireworksRef.current?.launchBurst()}
              onGoToCard={() => setActiveStage('keepsake')}
            />
          )}

          {activeStage === 'lanterns' && (
            <StageLanterns
              motionPaused={motionPaused}
              onLanternBurst={() => fireworksRef.current?.launchBurst()}
            />
          )}

          {activeStage === 'lounge' && (
            <StageLounge
              motionPaused={motionPaused}
              onMascotCelebration={(x, y) => fireworksRef.current?.launchBurst(x, y)}
            />
          )}

          {activeStage === 'keepsake' && (
            <StageKeepsake
              upcomingYear={target.year}
              motionPaused={motionPaused}
              card={sharedGreeting}
              onChangeCard={setSharedGreeting}
              onOpenEditModal={() => setIsEditModalOpen(true)}
              onPreviewCelebration={() => {
                setIsMidnightPreview(true)
                fireworksRef.current?.triggerMidnightBarrage()
              }}
            />
          )}
        </main>
      </div>

      <footer className="relative z-10 mx-auto w-full max-w-[1040px] px-4 pb-8 pt-2 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-[#FAF6EE]/10 bg-[#070B19]/75 px-5 py-3.5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#CBD5E8]">
            Happy New Year {target.year} · Midnight Gala Observatory · Music: Auld Lang
            Syne &amp; Midnight Starlight Waltz
          </p>
          <p className="font-hand text-base text-[#F7D060]">
            Click sky or top string lights for extra sparkle
          </p>
        </div>
      </footer>

      <EditCardModal
        isOpen={isEditModalOpen}
        card={sharedGreeting}
        onSave={(updated) => {
          setSharedGreeting((prev) => ({
            ...prev,
            ...updated,
            hasCustomParams: true,
          }))
          celebrationAudio.playEnvelopeOpen()
        }}
        onClose={() => setIsEditModalOpen(false)}
      />
    </div>
  )
}

export default App
