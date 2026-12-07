import type { AudioStateSnapshot } from '../audio/celebrationAudio'
import { SoundNoteGlyph, SparklerGlyph } from './Icons'

export type StageId = 'observatory' | 'lanterns' | 'lounge' | 'keepsake'

export const STAGES: readonly { id: StageId; num: number; label: string; shortLabel: string }[] = [
  { id: 'observatory', num: 1, label: 'Observatory', shortLabel: 'Observatory' },
  { id: 'lanterns', num: 2, label: 'Lantern Terrace', shortLabel: 'Lanterns' },
  { id: 'lounge', num: 3, label: 'Champagne Lounge', shortLabel: 'Lounge' },
  { id: 'keepsake', num: 4, label: 'Keepsake Card', shortLabel: 'Card' },
]

interface GalaTopBarProps {
  activeStage: StageId
  onSelectStage: (stage: StageId) => void
  onOpenEditCard: () => void
  audioState: AudioStateSnapshot
  festiveSky: boolean
  motionPaused: boolean
  onToggleMusic: () => void
  onCycleTrack: () => void
  onToggleFestiveSky: () => void
  onToggleMute: () => void
  onToggleMotion: () => void
}

export function GalaTopBar({
  activeStage,
  onSelectStage,
  onOpenEditCard,
  audioState,
  festiveSky,
  motionPaused,
  onToggleMusic,
  onCycleTrack,
  onToggleFestiveSky,
  onToggleMute,
  onToggleMotion,
}: GalaTopBarProps) {
  const trackShort =
    audioState.track === 'music-box'
      ? 'Box'
      : audioState.track === 'midnight-waltz'
        ? 'Waltz'
        : 'Classic'

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1060px] px-4 pt-12 sm:px-6 sm:pt-14">
      <div className="flex flex-col items-center justify-between gap-2.5 xl:flex-row">
        {/* 4-Stage Theater Rail */}
        <nav
          aria-label="New Year theater stages"
          className="w-full rounded-2xl border border-[#F7D060]/30 bg-[#0F162E]/88 p-1.5 backdrop-blur-md xl:w-auto"
        >
          <div
            role="tablist"
            aria-label="Gala rooms"
            className="grid grid-cols-2 gap-1 sm:flex sm:items-center sm:justify-center"
          >
            {STAGES.map((stage) => {
              const selected = stage.id === activeStage
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectStage(stage.id)}
                  className={`press-scale inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition-colors sm:justify-start sm:px-3 ${
                    selected
                      ? 'bg-[#F7D060] text-[#070B19]'
                      : 'text-[#CBD5E8] hover:bg-[#FAF6EE]/10 hover:text-[#FAF6EE]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      selected
                        ? 'bg-[#070B19] text-[#F7D060]'
                        : 'bg-[#FAF6EE]/12 text-[#F7D060]'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <span className="hidden sm:inline">{stage.label}</span>
                  <span className="sm:hidden">{stage.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Compact Utility Controls */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#FAF6EE]/15 bg-[#0F162E]/85 p-1.5">
          <button
            type="button"
            onClick={onOpenEditCard}
            className="press-scale min-h-11 rounded-xl border border-[#F7D060]/40 bg-[#070B19]/75 px-3 text-xs font-semibold text-[#F7D060] hover:bg-[#F7D060] hover:text-[#070B19]"
          >
            Edit Card
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={audioState.isPlaying}
            className={`press-scale inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold ${
              audioState.isPlaying
                ? 'bg-[#FF9F45] text-[#070B19]'
                : 'border border-[#FAF6EE]/18 bg-[#070B19]/60 text-[#FAF6EE] hover:border-[#F7D060]/60'
            }`}
          >
            <SoundNoteGlyph className="h-3.5 w-3.5" />
            <span>{audioState.isPlaying ? 'Playing' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={onCycleTrack}
            aria-label={`Switch music track, active track is ${trackShort}`}
            className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/18 bg-[#070B19]/60 px-2.5 text-xs font-medium text-[#FAF6EE] hover:border-[#F7D060]/60"
          >
            {trackShort}
          </button>

          <button
            type="button"
            onClick={onToggleFestiveSky}
            aria-pressed={festiveSky}
            aria-label={festiveSky ? 'Switch sky fireworks to calm pace' : 'Boost sky fireworks'}
            className={`press-scale inline-flex min-h-11 items-center gap-1 rounded-xl border px-2.5 text-xs font-medium ${
              festiveSky
                ? 'border-[#F472B6]/60 bg-[#F472B6]/20 text-[#FAF6EE]'
                : 'border-[#FAF6EE]/18 bg-[#070B19]/60 text-[#CBD5E8]'
            }`}
          >
            <SparklerGlyph className="h-3.5 w-3.5 text-[#F7D060]" />
            <span>{festiveSky ? 'Festive' : 'Calm'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionPaused}
            aria-label={motionPaused ? 'Resume animations' : 'Pause animations'}
            className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/18 bg-[#070B19]/60 px-2.5 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE]"
          >
            {motionPaused ? 'Resume' : 'Pause FX'}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={audioState.isMuted}
            className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/18 bg-[#070B19]/60 px-2.5 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE]"
          >
            {audioState.isMuted ? 'Unmute' : 'Mute'}
          </button>
        </div>
      </div>
    </header>
  )
}
