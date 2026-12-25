import type { AudioStateSnapshot } from '../audio/celebrationAudio'
import { SoundNoteGlyph, SparklerGlyph } from './Icons'

export type StageId = 'observatory' | 'lanterns' | 'lounge' | 'keepsake'

export const STAGES: readonly {
  id: StageId
  num: number
  label: string
  shortLabel: string
}[] = [
  { id: 'observatory', num: 1, label: 'Observatory', shortLabel: 'Observatory' },
  { id: 'lanterns', num: 2, label: 'Lanterns', shortLabel: 'Lanterns' },
  { id: 'lounge', num: 3, label: 'Lounge', shortLabel: 'Lounge' },
  { id: 'keepsake', num: 4, label: 'Keepsake Card', shortLabel: 'Card' },
]

interface GalaTopBarProps {
  activeStage: StageId
  onSelectStage: (stage: StageId) => void
  onOpenEditCard: () => void
  audioState: AudioStateSnapshot
  motionPaused: boolean
  onToggleMusic: () => void
  onNextSong: () => void
  onToggleMotion: () => void
  onTriggerFireworks: () => void
}

export function GalaTopBar({
  activeStage,
  onSelectStage,
  onOpenEditCard,
  audioState,
  motionPaused,
  onToggleMusic,
  onNextSong,
  onToggleMotion,
  onTriggerFireworks,
}: GalaTopBarProps) {
  return (
    <header className="relative z-20 mx-auto w-full max-w-[1220px] px-3 pt-[max(3.5rem,calc(env(safe-area-inset-top)+3rem))] sm:px-6 sm:pt-14">
      <div className="flex flex-col items-center justify-between gap-2.5 lg:flex-row">
        {/* 4-Stage Theater Rail */}
        <nav
          aria-label="New Year theater stages"
          className="w-full rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-1.5 backdrop-blur-md lg:w-auto"
        >
          <div
            role="tablist"
            aria-label="Gala rooms"
            className="grid grid-cols-2 gap-1.5 sm:flex sm:items-center sm:justify-center sm:gap-1"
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
                  className={`press-scale inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-xs font-semibold transition-colors sm:justify-start ${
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

        {/* Streamlined High-Impact Utility Controls */}
        <div className="grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-[#FAF6EE]/18 bg-[#0B1024]/82 p-1.5 backdrop-blur-md sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center lg:flex-nowrap">
          <button
            type="button"
            onClick={onOpenEditCard}
            className="press-scale min-h-11 whitespace-nowrap rounded-xl border border-[#F7D060]/45 bg-[#070B19]/80 px-3 text-xs font-semibold text-[#F7D060] hover:bg-[#F7D060] hover:text-[#070B19]"
          >
            Edit Card
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={audioState.isPlaying}
            className={`press-scale inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-xs font-semibold sm:w-[116px] ${
              audioState.isPlaying
                ? 'bg-[#FF9F45] text-[#070B19]'
                : 'border border-[#FAF6EE]/20 bg-[#070B19]/70 text-[#FAF6EE] hover:border-[#F7D060]'
            }`}
          >
            <SoundNoteGlyph className="h-3.5 w-3.5 shrink-0" />
            <span>{audioState.isPlaying ? 'Pause Music' : 'Play Music'}</span>
          </button>

          <button
            type="button"
            onClick={onNextSong}
            className="press-scale min-h-11 whitespace-nowrap rounded-xl border border-[#FAF6EE]/20 bg-[#070B19]/70 px-3 text-xs font-semibold text-[#FAF6EE] hover:border-[#F7D060] hover:text-[#F7D060]"
          >
            Next Song
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionPaused}
            className={`press-scale min-h-11 whitespace-nowrap rounded-xl border px-3 text-xs font-semibold sm:w-[118px] ${
              motionPaused
                ? 'border-[#F7D060] bg-[#F7D060]/20 text-[#F7D060]'
                : 'border-[#FAF6EE]/20 bg-[#070B19]/70 text-[#FAF6EE] hover:border-[#F7D060] hover:text-[#F7D060]'
            }`}
          >
            {motionPaused ? 'Resume Motion' : 'Pause Motion'}
          </button>

          <button
            type="button"
            onClick={onTriggerFireworks}
            className="press-scale col-span-2 inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#F472B6] px-3 text-xs font-semibold text-[#070B19] hover:bg-[#f9a8d4] sm:col-span-1"
          >
            <SparklerGlyph className="h-3.5 w-3.5 shrink-0" />
            <span>Fireworks!</span>
          </button>
        </div>
      </div>
    </header>
  )
}
