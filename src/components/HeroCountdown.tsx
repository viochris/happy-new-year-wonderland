import { useEffect, useState } from 'react'
import {
  getCountdownParts,
  padTwo,
  type NewYearTarget,
} from '../utils/countdown'
import type { GreetingCardData } from '../utils/cardParams'
import { CARD_MOODS } from '../data/greetings'
import { EnvelopeGlyph, SparklerGlyph, WaxSealGlyph } from './Icons'

interface HeroCountdownProps {
  target: NewYearTarget
  isMidnightMode: boolean
  onToggleMidnightPreview: () => void
  onLaunchSkyBurst: () => void
  sharedGreeting: GreetingCardData
  onDismissSharedBanner: () => void
}

export function HeroCountdown({
  target,
  isMidnightMode,
  onToggleMidnightPreview,
  onLaunchSkyBurst,
  sharedGreeting,
  onDismissSharedBanner,
}: HeroCountdownProps) {
  const [now, setNow] = useState<Date>(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const parts = getCountdownParts(now, target.targetDate)
  const celebratingNow = isMidnightMode || parts.isMidnight
  const sharedMoodMeta =
    CARD_MOODS.find((m) => m.id === sharedGreeting.mood) ?? CARD_MOODS[0]!

  return (
    <header
      id="sky"
      className="relative z-10 flex min-h-[92vh] flex-col justify-between pb-10 pt-5"
    >
      {/* Top navigation strip */}
      <nav
        aria-label="Celebration sections"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#sky"
          className="font-display text-2xl font-semibold tracking-tight text-[#FAF6EE] hover:text-[#F7D060]"
        >
          Midnight <span className="italic text-[#F7D060]">Wonderland</span>
        </a>

        <div className="flex flex-wrap items-center gap-2 sm:gap-5">
          <a
            href="#friends"
            className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-[#CBD5E8] transition-colors hover:text-[#F7D060]"
          >
            Celebration Cast
          </a>
          <a
            href="#lanterns"
            className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-[#CBD5E8] transition-colors hover:text-[#F7D060]"
          >
            Wish Lanterns
          </a>
          <a
            href="#card-maker"
            className="inline-flex min-h-11 items-center rounded-lg border border-[#F7D060]/40 bg-[#0F162E]/80 px-3.5 text-sm font-medium text-[#F7D060] transition-colors hover:border-[#F7D060] hover:bg-[#F7D060] hover:text-[#070B19]"
          >
            Send a Card
          </a>
        </div>
      </nav>

      {/* Center Stage: Countdown & Keepsake Spotlight */}
      <div className="mx-auto my-auto w-full max-w-5xl px-5 py-8 text-center sm:px-8">
        {sharedGreeting.hasCustomParams && (
          <div
            aria-label="Personal New Year card received"
            className={`mx-auto mb-8 max-w-2xl rounded-2xl border ${sharedMoodMeta.borderClass} bg-gradient-to-br ${sharedMoodMeta.cardGradient} p-6 text-left shadow-xl`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7D060]/35 bg-[#070B19]/70 text-[#F7D060]">
                  <WaxSealGlyph className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F7D060]">
                    Personal Card · {sharedMoodMeta.label}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#FAF6EE]">
                    Dear {sharedGreeting.to},
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onDismissSharedBanner}
                className="press-scale min-h-11 rounded-lg px-3 text-xs font-medium text-[#CBD5E8] hover:bg-[#FAF6EE]/10 hover:text-[#FAF6EE]"
              >
                Hide Card
              </button>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#FAF6EE] sm:text-lg">
              {sharedGreeting.msg}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF6EE]/10 pt-4">
              <p className="font-display text-xl italic text-[#F7D060]">
                With warmth, {sharedGreeting.from}
              </p>
              <a
                href="#card-maker"
                className="press-scale inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7D060] px-4 py-2 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
              >
                <EnvelopeGlyph className="h-4 w-4" />
                <span>Send a Card Back</span>
              </a>
            </div>
          </div>
        )}

        <p className="hero-stagger text-sm font-medium tracking-wide text-[#FF9F45]">
          {celebratingNow
            ? `Midnight Has Arrived · Welcome ${target.year}`
            : `Counting Down Together to January 1, ${target.year}`}
        </p>

        <h1 className="hero-stagger font-display mt-3 text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAF6EE] sm:text-7xl">
          {celebratingNow ? (
            <>
              Happy New Year{' '}
              <span className="italic text-[#F7D060]">{target.year}!</span>
            </>
          ) : (
            <>
              Lanterns &amp; Starlight for{' '}
              <span className="italic text-[#F7D060]">New Year {target.year}</span>
            </>
          )}
        </h1>

        <p className="hero-stagger mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E8] sm:text-lg">
          Click anywhere in the night sky to launch celebratory fireworks, light a
          wish lantern, and craft a keepsake greeting for someone you cherish.
        </p>

        {/* Glassmorphic Countdown Plate (Element 1 of 2 allowed glass surfaces) */}
        <div className="hero-stagger mx-auto mt-8 max-w-3xl rounded-2xl border border-[#F7D060]/30 bg-[#0F162E]/78 p-5 backdrop-blur-md sm:p-7">
          {celebratingNow ? (
            <div className="py-3">
              <p className="font-display text-3xl font-semibold italic text-[#F7D060] sm:text-4xl">
                HAPPY NEW YEAR {target.year}!
              </p>
              <p className="mt-2 text-sm text-[#CBD5E8] sm:text-base">
                Cheers to bright horizons, warm gatherings, and fresh beginnings.
              </p>
            </div>
          ) : (
            <div
              role="timer"
              aria-live="off"
              aria-label={`Countdown to New Year ${target.year}`}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            >
              {[
                { label: 'Days', value: String(parts.days) },
                { label: 'Hours', value: padTwo(parts.hours) },
                { label: 'Minutes', value: padTwo(parts.minutes) },
                { label: 'Seconds', value: padTwo(parts.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-[#FAF6EE]/10 bg-[#070B19]/70 px-3 py-4"
                >
                  <div className="font-clock text-3xl font-semibold tracking-tight text-[#FAF6EE] sm:text-5xl">
                    {unit.value}
                  </div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-widest text-[#F7D060]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onToggleMidnightPreview}
              aria-pressed={isMidnightMode}
              className="press-scale inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F7D060] px-6 py-3 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082] sm:w-auto"
            >
              <SparklerGlyph className="h-4 w-4" />
              <span>
                {isMidnightMode
                  ? 'Return to Live Countdown'
                  : 'Preview Midnight Celebration'}
              </span>
            </button>

            <button
              type="button"
              onClick={onLaunchSkyBurst}
              className="press-scale inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#FF9F45]/50 bg-[#070B19]/75 px-5 py-3 text-sm font-semibold text-[#FAF6EE] hover:border-[#FF9F45] hover:text-[#FF9F45] sm:w-auto"
            >
              Launch a Sky Burst
            </button>
          </div>
        </div>
      </div>

      {/* Warm Rooftop Skyline Silhouette */}
      <div className="pointer-events-none mx-auto w-full max-w-6xl px-5 sm:px-8" aria-hidden="true">
        <svg viewBox="0 0 1200 72" className="h-12 w-full text-[#0F162E]">
          <path
            d="M0 72V44h48V28h34v16h40V18h54v26h28V34h46v10h60V22h42v22h44V12h62v32h50V30h38v14h70V20h48v24h56V32h40v12h64V16h52v28h46V26h44v18h66V24h54v20h64v28H0z"
            fill="currentColor"
          />
          {[62, 144, 158, 322, 412, 434, 628, 796, 814, 986, 1110].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={idx % 2 === 0 ? 34 : 42}
              width="6"
              height="8"
              rx="1"
              fill={idx % 3 === 0 ? '#FF9F45' : '#F7D060'}
              opacity="0.7"
            />
          ))}
        </svg>
      </div>
    </header>
  )
}
