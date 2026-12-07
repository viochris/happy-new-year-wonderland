import type { GreetingCardData } from '../utils/cardParams'
import { SparklerGlyph, WaxSealGlyph } from './Icons'

interface EntranceCurtainProps {
  upcomingYear: number
  sharedGreeting: GreetingCardData
  onEnterWithMusic: () => void
  onEnterQuietly: () => void
}

export function EntranceCurtain({
  upcomingYear,
  sharedGreeting,
  onEnterWithMusic,
  onEnterQuietly,
}: EntranceCurtainProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="curtain-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B19]/96 px-5 py-8 text-[#FAF6EE]"
    >
      <div className="relative w-full max-w-xl rounded-2xl border border-[#F7D060]/35 bg-[#0F162E] px-6 py-10 text-center shadow-2xl sm:px-10 sm:py-12">
        {/* Warm rooftop string lights crest */}
        <svg
          viewBox="0 0 360 44"
          className="mx-auto mb-5 h-9 w-64 text-[#F7D060]"
          aria-hidden="true"
        >
          <path
            d="M10 10 Q180 34 350 10"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {[36, 94, 152, 208, 266, 324].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy={i === 2 || i === 3 ? 21 : i === 1 || i === 4 ? 18 : 13}
              r="4.2"
              fill={i % 2 === 0 ? '#F7D060' : '#FF9F45'}
            />
          ))}
        </svg>

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F7D060]/40 bg-[#070B19]/80 text-[#F7D060]">
          <WaxSealGlyph className="h-7 w-7" />
        </div>

        {sharedGreeting.hasCustomParams ? (
          <>
            <p className="text-sm font-medium tracking-wide text-[#F7D060]">
              A Midnight Keepsake for {sharedGreeting.to}
            </p>
            <h1
              id="curtain-heading"
              className="font-display mt-2 text-4xl font-semibold leading-tight text-[#FAF6EE] sm:text-5xl"
            >
              Warm Wishes from{' '}
              <span className="italic text-[#F7D060]">{sharedGreeting.from}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#CBD5E8]">
              Step onto the lantern-lit rooftop to unseal your New Year card, launch
              midnight fireworks, and hear Auld Lang Syne.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium tracking-wide text-[#F7D060]">
              New Year&apos;s Eve Celebration · {upcomingYear}
            </p>
            <h1
              id="curtain-heading"
              className="font-display mt-2 text-4xl font-semibold leading-tight text-[#FAF6EE] sm:text-5xl"
            >
              Step Out Under the{' '}
              <span className="italic text-[#F7D060]">Midnight Sky</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#CBD5E8]">
              Count down to January 1 with gentle music, interactive sky fireworks,
              floating wish lanterns, and heartfelt cards to share.
            </p>
          </>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onEnterWithMusic}
            className="press-scale inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#F7D060] px-6 py-3 text-base font-semibold text-[#070B19] hover:bg-[#ffe082] sm:w-auto"
          >
            <SparklerGlyph className="h-5 w-5" />
            <span>Light Up the New Year &amp; Start Music</span>
          </button>

          <button
            type="button"
            onClick={onEnterQuietly}
            className="press-scale inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#CBD5E8]/30 bg-transparent px-5 py-3 text-sm font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE] sm:w-auto"
          >
            Enter Quietly
          </button>
        </div>
      </div>
    </div>
  )
}
