import { useEffect, useRef, useState } from 'react'
import {
  getCountdownParts,
  padTwo,
  type NewYearTarget,
} from '../utils/countdown'
import { FIREWORKS_VIDEOS } from '../data/greetings'
import { assetUrl } from '../utils/assetUrl'
import type { GreetingCardData } from '../utils/cardParams'
import { CardFiligree } from './GalaDecorations'
import { PauseGlyph, PlayGlyph, SparklerGlyph } from './Icons'

interface StageObservatoryProps {
  target: NewYearTarget
  isMidnightMode: boolean
  motionPaused: boolean
  sharedGreeting: GreetingCardData
  onToggleMidnightPreview: () => void
  onLaunchSalvo: () => void
  onGoToCard: () => void
}

export function StageObservatory({
  target,
  isMidnightMode,
  motionPaused,
  sharedGreeting,
  onToggleMidnightPreview,
  onLaunchSalvo,
  onGoToCard,
}: StageObservatoryProps) {
  const [now, setNow] = useState<Date>(() => new Date())
  const [clipIdx, setClipIdx] = useState(0)
  const [videoPaused, setVideoPaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const activeClip = FIREWORKS_VIDEOS[clipIdx] ?? FIREWORKS_VIDEOS[0]!
  const shouldPauseVideo = motionPaused || videoPaused

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (shouldPauseVideo) {
      el.pause()
    } else {
      el.play().catch(() => {
        // Autoplay may be deferred until user interaction on strict browsers
      })
    }
  }, [shouldPauseVideo, clipIdx])

  const parts = getCountdownParts(now, target.targetDate)
  const celebratingNow = isMidnightMode || parts.isMidnight

  const handleVideoEnded = () => {
    if (shouldPauseVideo) return
    setClipIdx((prev) => (prev + 1) % FIREWORKS_VIDEOS.length)
  }

  const toggleVideoPlayback = () => {
    setVideoPaused((prev) => !prev)
  }

  return (
    <section
      aria-labelledby="observatory-heading"
      className="stage-enter mx-auto w-full max-w-[1040px] px-4 pb-8 pt-5 sm:px-6"
    >
      {/* Multi-Font Stage Header */}
      <div className="text-center">
        <p className="font-hand text-xl font-semibold text-[#FF9F45] sm:text-2xl">
          {sharedGreeting.hasCustomParams
            ? `Midnight Observatory · Prepared for ${sharedGreeting.to}`
            : `Midnight Observatory · Countdown to ${target.year}`}
        </p>
        <h1
          id="observatory-heading"
          className="font-editorial mt-1 text-3xl font-bold leading-tight text-[#FAF6EE] sm:text-5xl"
        >
          {celebratingNow ? (
            <>
              Happy New Year{' '}
              <span className="font-calligraphy block whitespace-nowrap text-5xl font-normal text-[#F7D060] sm:text-6xl lg:inline">
                {target.year}!
              </span>
            </>
          ) : (
            <>
              Waiting for the{' '}
              <span className="font-calligraphy block whitespace-nowrap text-5xl font-normal text-[#F7D060] sm:text-6xl lg:inline">
                Golden Midnight
              </span>
            </>
          )}
        </h1>
      </div>

      {/* Hero Real Fireworks Video Reel */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#F7D060]/40 bg-[#0B1024]/88 p-3 shadow-2xl backdrop-blur-md sm:p-4">
        <CardFiligree />

        <div className="relative overflow-hidden rounded-xl border border-[#FAF6EE]/15 bg-[#070B19]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleVideoPlayback()
            }}
            aria-label={shouldPauseVideo ? 'Play fireworks video' : 'Pause fireworks video'}
            aria-pressed={shouldPauseVideo}
            className="group relative block w-full overflow-hidden bg-[#070B19] text-left focus-visible:outline-offset-[-3px]"
          >
            <video
              key={activeClip.id}
              ref={videoRef}
              src={assetUrl(activeClip.videoPath)}
              poster={assetUrl(activeClip.posterPath)}
              autoPlay={!shouldPauseVideo}
              muted
              playsInline
              preload="metadata"
              onEnded={handleVideoEnded}
              aria-label={`${activeClip.title} fireworks celebration video`}
              className="aspect-video w-full object-cover"
            />
            {shouldPauseVideo && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#070B19]/35"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F7D060]/70 bg-[#070B19]/80 text-[#F7D060] shadow-xl backdrop-blur-sm">
                  <PlayGlyph className="ml-1 h-7 w-7" />
                </span>
              </span>
            )}
          </button>

          {/* Clean Centered Caption & Icon Control Bar below Video */}
          <div className="relative flex flex-col items-center justify-center gap-2.5 border-t border-[#FAF6EE]/10 bg-[#070B19]/95 px-4 py-3.5 text-center sm:px-16">
            <div className="min-w-0">
              <p className="font-gala text-xs tracking-widest text-[#F7D060] sm:text-sm">
                {activeClip.location.toUpperCase()}
              </p>
              <p className="font-display text-base italic leading-snug text-[#FAF6EE] sm:text-lg">
                {activeClip.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleVideoPlayback()
              }}
              aria-label={shouldPauseVideo ? 'Play video' : 'Pause video'}
              aria-pressed={shouldPauseVideo}
              className="press-scale inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7D060]/60 bg-[#0B1024] text-[#F7D060] hover:bg-[#F7D060] hover:text-[#070B19] sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2"
            >
              {shouldPauseVideo ? (
                <PlayGlyph className="ml-0.5 h-5 w-5" />
              ) : (
                <PauseGlyph className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Scene Switcher Bar */}
        <div
          role="tablist"
          aria-label="Fireworks celebration scenes"
          className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-3"
        >
          {FIREWORKS_VIDEOS.map((clip, idx) => {
            const selected = idx === clipIdx
            return (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setClipIdx(idx)}
                className={`press-scale flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                  selected
                    ? 'border-[#F7D060] bg-[#F7D060] text-[#070B19]'
                    : 'border-[#FAF6EE]/15 bg-[#070B19]/70 text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE]'
                }`}
              >
                <span className="leading-tight">
                  {idx + 1}. {clip.title}
                </span>
                <span
                  className={`text-[11px] font-medium leading-tight ${
                    selected ? 'text-[#070B19]/75' : 'text-[#F7D060]'
                  }`}
                >
                  {clip.location.split(',')[0]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Balanced 2-Column Countdown & Actions */}
      <div className="mt-5 grid grid-cols-1 items-stretch gap-4 md:grid-cols-12">
        {/* Left: Live Countdown */}
        <div className="relative flex flex-col justify-center rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/85 p-5 shadow-2xl backdrop-blur-md md:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9F45]">
              {celebratingNow
                ? `Midnight Celebrations Active · ${target.year}`
                : `January 1, ${target.year} Countdown`}
            </p>
            {sharedGreeting.hasCustomParams && (
              <button
                type="button"
                onClick={onGoToCard}
                className="press-scale min-h-9 rounded-lg border border-[#F472B6]/45 bg-[#F472B6]/15 px-3 text-xs font-semibold text-[#FAF6EE] hover:bg-[#F472B6]/30"
              >
                Open Card from {sharedGreeting.from}
              </button>
            )}
          </div>

          {celebratingNow ? (
            <div className="mt-4 rounded-xl border border-[#F7D060]/45 bg-[#070B19]/80 px-5 py-6 text-center">
              <p className="font-gala text-2xl text-[#F7D060] sm:text-3xl">
                HAPPY NEW YEAR {target.year}!
              </p>
              <p className="font-display mt-2 text-lg italic text-[#FAF6EE] sm:text-xl">
                Cheers to bright horizons, joyful tables, and fresh beginnings.
              </p>
            </div>
          ) : (
            <div
              role="timer"
              aria-live="off"
              aria-label={`Countdown to New Year ${target.year}`}
              className="mt-4 grid grid-cols-4 gap-2 sm:gap-3"
            >
              {[
                { label: 'Days', value: String(parts.days) },
                { label: 'Hours', value: padTwo(parts.hours) },
                { label: 'Mins', value: padTwo(parts.minutes) },
                { label: 'Secs', value: padTwo(parts.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-[#FAF6EE]/12 bg-[#070B19]/80 px-2 py-3 text-center sm:px-3 sm:py-3.5"
                >
                  <div className="font-clock text-2xl font-semibold text-[#FAF6EE] sm:text-4xl">
                    {unit.value}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#F7D060] sm:text-[11px]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Clear Celebration Controls */}
        <div className="relative flex flex-col justify-center gap-3 rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/85 p-5 shadow-2xl backdrop-blur-md md:col-span-5">
          <p className="font-display text-lg italic leading-snug text-[#CBD5E8]">
            Click anywhere in the night sky or trigger a celebration salvo right now.
          </p>

          <button
            type="button"
            onClick={onToggleMidnightPreview}
            aria-pressed={isMidnightMode}
            className="press-scale inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F7D060] px-4 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
          >
            <SparklerGlyph className="h-4 w-4 shrink-0" />
            <span>
              {isMidnightMode
                ? 'Back to Live Countdown'
                : 'Preview Midnight Celebration'}
            </span>
          </button>

          <button
            type="button"
            onClick={onLaunchSalvo}
            className="press-scale inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#FF9F45]/60 bg-[#FF9F45]/18 px-4 text-sm font-semibold text-[#FF9F45] hover:bg-[#FF9F45] hover:text-[#070B19]"
          >
            <span>Launch Sky Salvo</span>
          </button>
        </div>
      </div>
    </section>
  )
}
