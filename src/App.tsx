import { useEffect, useMemo, useRef, useState } from 'react'
import {
  celebrationAudio,
  TRACK_LABELS,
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
  const toastTimerRef = useRef<number | null>(null)

  const target = useMemo(() => getUpcomingNewYearTarget(), [])
  const [sharedGreeting, setSharedGreeting] = useState<GreetingCardData>(() =>
    parseGreetingParams(window.location.search),
  )

  const [hasEntered, setHasEntered] = useState(false)
  const [activeStage, setActiveStage] = useState<StageId>('observatory')
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isMidnightPreview, setIsMidnightPreview] = useState(target.isNewYearDay)
  const [motionPaused, setMotionPaused] = useState(prefersReducedMotionInitial)
  const [statusToast, setStatusToast] = useState<string | null>(null)
  const [audioState, setAudioState] = useState<AudioStateSnapshot>(() =>
    celebrationAudio.getSnapshot(),
  )

  useEffect(() => {
    return celebrationAudio.subscribe(setAudioState)
  }, [])

  const showNotice = (message: string) => {
    setStatusToast(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setStatusToast(null)
    }, 2800)
  }

  const handleEnterWithMusic = () => {
    setHasEntered(true)
    celebrationAudio.unlockAndStartMusic()
    window.setTimeout(() => {
      fireworksRef.current?.launchSalvo()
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
        showNotice(`Midnight Ball Drop active for ${target.year}!`)
      } else {
        showNotice('Returned to live January 1 countdown.')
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
      className={`gala-backdrop relative flex min-h-[100svh] flex-col justify-between overflow-x-hidden text-[#FAF6EE] ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      <FireworksCanvas
        ref={fireworksRef}
        motionPaused={motionPaused}
        isMidnightMode={isMidnightPreview}
      />

      <GalaDecorations
        onBulbChime={(idx) => {
          const x = ((idx + 0.5) / 12) * window.innerWidth
          fireworksRef.current?.launchBurst(x, window.innerHeight * 0.2)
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

      {/* Live Action Status Toast */}
      {statusToast && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed left-1/2 top-14 z-40 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-[#F7D060]/60 bg-[#070B19]/92 px-4 py-2 text-center text-xs font-semibold text-[#F7D060] shadow-xl backdrop-blur-md sm:top-16"
        >
          {statusToast}
        </div>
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
          onToggleMusic={() => {
            celebrationAudio.toggleMusic()
            showNotice(
              audioState.isPlaying
                ? 'Music paused.'
                : `Now Playing: ${TRACK_LABELS[audioState.track]}`,
            )
          }}
          onNextSong={() => {
            const nextTrack = celebrationAudio.cycleTrackAndPlay()
            showNotice(`Now Playing: ${TRACK_LABELS[nextTrack]}`)
          }}
          onTriggerFireworks={() => {
            fireworksRef.current?.launchSalvo()
          }}
        />

        <main className="relative z-10">
          {activeStage === 'observatory' && (
            <StageObservatory
              target={target}
              isMidnightMode={isMidnightPreview}
              motionPaused={motionPaused}
              sharedGreeting={sharedGreeting}
              onToggleMidnightPreview={handleToggleMidnightPreview}
              onLaunchSalvo={() => fireworksRef.current?.launchSalvo()}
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
              onTriggerSalvo={() => fireworksRef.current?.launchSalvo()}
            />
          )}

          {activeStage === 'keepsake' && (
            <StageKeepsake
              upcomingYear={target.year}
              motionPaused={motionPaused}
              card={sharedGreeting}
              onChangeCard={setSharedGreeting}
              onOpenEditModal={() => setIsEditModalOpen(true)}
              onNotify={showNotice}
              onSparkBurst={(x, y) => fireworksRef.current?.launchBurst(x, y)}
            />
          )}
        </main>
      </div>

      <footer className="relative z-10 mx-auto w-full max-w-[1040px] px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-2 sm:px-6">
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#FAF6EE]/12 bg-[#070B19]/78 px-5 py-4 text-center backdrop-blur-md">
          <p className="text-xs text-[#CBD5E8] sm:text-sm">
            Happy New Year {target.year} · Midnight Gala Observatory ·{' '}
            {TRACK_LABELS[audioState.track]}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                celebrationAudio.toggleMute()
                showNotice(audioState.isMuted ? 'Audio unmuted.' : 'Audio muted.')
              }}
              aria-pressed={audioState.isMuted}
              className="press-scale min-h-10 rounded-lg border border-[#FAF6EE]/18 bg-[#0B1024]/70 px-4 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060] hover:text-[#FAF6EE]"
            >
              {audioState.isMuted ? 'Unmute Audio' : 'Mute Audio'}
            </button>
            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              aria-pressed={motionPaused}
              className="press-scale min-h-10 rounded-lg border border-[#FAF6EE]/18 bg-[#0B1024]/70 px-4 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060] hover:text-[#FAF6EE]"
            >
              {motionPaused ? 'Resume Sky Motion' : 'Pause Sky Motion'}
            </button>
          </div>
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
          showNotice(`Card updated for ${updated.to}!`)
        }}
        onClose={() => setIsEditModalOpen(false)}
      />
    </div>
  )
}

export default App
