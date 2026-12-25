import type { GreetingCardData } from '../utils/cardParams'
import { assetUrl } from '../utils/assetUrl'
import { CardFiligree } from './GalaDecorations'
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B19]/94 px-4 py-6 text-[#FAF6EE] backdrop-blur-sm"
    >
      <div className="modal-reveal relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#F7D060]/45 bg-gradient-to-b from-[#131936] to-[#090D1F] px-6 py-9 text-center shadow-2xl sm:px-10 sm:py-11">
        <CardFiligree />

        {/* Crossed Champagne Ribbon Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-14 h-px bg-gradient-to-r from-transparent via-[#F7D060]/45 to-transparent"
        />

        {/* Circular Watch Crest */}
        <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border-2 border-[#F7D060]/65 bg-[#070B19] p-1 shadow-lg">
          <img
            src={assetUrl('media/mascot-clock.svg')}
            alt="Antique midnight pocket watch mascot welcoming the New Year"
            width={80}
            height={80}
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <p className="font-hand text-xl font-semibold text-[#FF9F45]">
          {sharedGreeting.hasCustomParams
            ? `A Personal Midnight Invitation for ${sharedGreeting.to}`
            : `Midnight Gala Observatory · ${upcomingYear}`}
        </p>

        <h1
          id="curtain-heading"
          className="font-editorial mt-1.5 text-3xl font-bold leading-tight text-[#FAF6EE] sm:text-5xl"
        >
          {sharedGreeting.hasCustomParams ? (
            <>
              Warm Wishes from{' '}
              <span className="font-calligraphy block pt-1 text-5xl font-normal text-[#F7D060] sm:text-6xl">
                {sharedGreeting.from}
              </span>
            </>
          ) : (
            <>
              Step Inside the{' '}
              <span className="font-calligraphy block pt-1 text-5xl font-normal text-[#F7D060] sm:text-6xl">
                New Year Wonderland
              </span>
            </>
          )}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#CBD5E8] sm:text-base">
          Explore four enchanted midnight stops: real fireworks scenes from around
          the world, glowing sky lanterns, champagne lounge companions, and your
          keepsake New Year card.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onEnterWithMusic}
            className="press-scale inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#F7D060] px-6 py-3 text-sm font-semibold text-[#070B19] shadow-lg hover:bg-[#ffe082] sm:w-auto sm:text-base"
          >
            <SparklerGlyph className="h-5 w-5" />
            <span>Light Up the New Year &amp; Start Music</span>
          </button>

          <button
            type="button"
            onClick={onEnterQuietly}
            className="press-scale inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#CBD5E8]/30 bg-[#070B19]/60 px-5 py-3 text-sm font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE] sm:w-auto"
          >
            Enter Quietly
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#CBD5E8]/80">
          <WaxSealGlyph className="h-4 w-4 text-[#F472B6]" />
          <span>Click the top string lights anytime for musical chimes</span>
        </div>
      </div>
    </div>
  )
}
