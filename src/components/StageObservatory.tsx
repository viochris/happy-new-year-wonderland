import { useEffect, useState } from 'react'
import {
  getCountdownParts,
  padTwo,
  type NewYearTarget,
} from '../utils/countdown'
import { assetUrl } from '../utils/assetUrl'
import type { GreetingCardData } from '../utils/cardParams'
import { MidnightBall3D } from './MidnightBall3D'
import { CardFiligree } from './GalaDecorations'
import { SparklerGlyph } from './Icons'

interface StageObservatoryProps {
  target: NewYearTarget
  isMidnightMode: boolean
  motionPaused: boolean
  sharedGreeting: GreetingCardData
  onToggleMidnightPreview: () => void
  onLaunchSkyBurst: (x?: number, y?: number) => void
  onLaunchSalvo: () => void
  onGoToCard: () => void
}

export function StageObservatory({
  target,
  isMidnightMode,
  motionPaused,
  sharedGreeting,
  onToggleMidnightPreview,
  onLaunchSkyBurst,
  onLaunchSalvo,
  onGoToCard,
}: StageObservatoryProps) {
  const [now, setNow] = useState<Date>(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const parts = getCountdownParts(now, target.targetDate)
  const celebratingNow = isMidnightMode || parts.isMidnight

  return (
    <section
      aria-labelledby="observatory-heading"
      className="stage-enter mx-auto w-full max-w-[1040px] px-4 pb-10 pt-5 sm:px-6"
    >
      {/* Multi-Font Stage Header */}
      <div className="text-center">
        <p className="font-hand text-2xl font-semibold text-[#FF9F45]">
          {sharedGreeting.hasCustomParams
            ? `Midnight Observatory · Prepared for ${sharedGreeting.to}`
            : `Midnight Observatory · Countdown to ${target.year}`}
        </p>
        <h1
          id="observatory-heading"
          className="font-editorial mt-1 text-4xl font-bold leading-tight text-[#FAF6EE] sm:text-5xl"
        >
          {celebratingNow ? (
            <>
              Happy New Year{' '}
              <span className="font-calligraphy text-5xl font-normal text-[#F7D060] sm:text-6xl">
                {target.year}!
              </span>
            </>
          ) : (
            <>
              Waiting for the{' '}
              <span className="font-calligraphy text-5xl font-normal text-[#F7D060] sm:text-6xl">
                Golden Midnight
              </span>
            </>
          )}
        </h1>
      </div>

      {/* Balanced 2-Column Theater Diorama */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Interactive 3D Midnight Crystal Ball Drop */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md lg:col-span-5">
          <CardFiligree />

          <div className="flex items-center justify-between gap-2">
            <span className="font-gala text-base tracking-widest text-[#F7D060]">
              {target.year} CRYSTAL SPHERE
            </span>
            <span className="rounded-lg border border-[#F7D060]/35 bg-[#070B19]/75 px-2.5 py-1 text-xs font-medium text-[#CBD5E8]">
              3D Interactive
            </span>
          </div>

          <MidnightBall3D
            isDropped={celebratingNow}
            motionPaused={motionPaused}
            onCrystalTap={onLaunchSkyBurst}
          />

          <div className="mt-2 flex flex-col items-center gap-2.5 text-center">
            <p className="text-xs text-[#CBD5E8]">
              Move cursor to tilt sphere · Click crystal to chime &amp; launch sky burst
            </p>
            <button
              type="button"
              onClick={onToggleMidnightPreview}
              aria-pressed={isMidnightMode}
              className="press-scale inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F7D060] px-4 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
            >
              <SparklerGlyph className="h-4 w-4" />
              <span>
                {isMidnightMode
                  ? 'Reset Crystal & Return to Countdown'
                  : 'Preview Midnight Celebration & Ball Drop'}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Live Countdown Clock & Panoramic Fireworks Window */}
        <div className="relative flex flex-col justify-between gap-5 rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md sm:p-6 lg:col-span-7">
          <CardFiligree />

          {/* Countdown Box */}
          <div>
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
              <div className="mt-4 rounded-xl border border-[#F7D060]/45 bg-[#070B19]/80 px-5 py-7 text-center">
                <p className="font-gala text-2xl text-[#F7D060] sm:text-3xl">
                  HAPPY NEW YEAR {target.year}!
                </p>
                <p className="font-display mt-2 text-xl italic text-[#FAF6EE]">
                  Cheers to bright horizons, joyful tables, and fresh beginnings.
                </p>
              </div>
            ) : (
              <div
                role="timer"
                aria-live="off"
                aria-label={`Countdown to New Year ${target.year}`}
                className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {[
                  { label: 'Days', value: String(parts.days) },
                  { label: 'Hours', value: padTwo(parts.hours) },
                  { label: 'Minutes', value: padTwo(parts.minutes) },
                  { label: 'Seconds', value: padTwo(parts.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-[#FAF6EE]/12 bg-[#070B19]/80 px-3 py-3.5 text-center"
                  >
                    <div className="font-clock text-3xl font-semibold text-[#FAF6EE] sm:text-4xl">
                      {unit.value}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-[#F7D060]">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Real Panoramic Midnight City Fireworks Window */}
          <figure className="relative overflow-hidden rounded-xl border border-[#FAF6EE]/15 bg-[#070B19]">
            <img
              src={assetUrl('media/ny-skyline-fireworks.jpg')}
              alt="New Year fireworks bursting over a glowing city skyline and river"
              width={1280}
              height={720}
              fetchPriority="high"
              className="aspect-[16/8] w-full object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#070B19]/92 px-4 py-3">
              <figcaption className="font-display text-base italic text-[#CBD5E8]">
                Click anywhere on the night sky or tap below to send a firework skyward.
              </figcaption>
              <button
                type="button"
                onClick={onLaunchSalvo}
                className="press-scale min-h-11 rounded-lg border border-[#FF9F45]/60 bg-[#FF9F45]/18 px-4 text-xs font-semibold text-[#FF9F45] hover:bg-[#FF9F45] hover:text-[#070B19]"
              >
                Launch Sky Salvo
              </button>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
