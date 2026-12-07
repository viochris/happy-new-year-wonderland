import type { AudioStateSnapshot, MusicTrackId } from '../audio/celebrationAudio'
import { SoundNoteGlyph } from './Icons'

interface AudioMotionControllerProps {
  audioState: AudioStateSnapshot
  motionPaused: boolean
  onToggleMusic: () => void
  onSwitchTrack: (track: MusicTrackId) => void
  onToggleSfx: () => void
  onToggleMute: () => void
  onToggleMotion: () => void
}

export function AudioMotionController({
  audioState,
  motionPaused,
  onToggleMusic,
  onSwitchTrack,
  onToggleSfx,
  onToggleMute,
  onToggleMotion,
}: AudioMotionControllerProps) {
  const nextTrack: MusicTrackId =
    audioState.track === 'music-box' ? 'classic-auld' : 'music-box'

  return (
    <aside
      aria-label="Music, sound effects, and motion controls"
      className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-1 rounded-2xl border border-[#F7D060]/30 bg-[#0F162E]/92 p-1.5 shadow-xl backdrop-blur-md sm:inset-x-auto sm:bottom-4 sm:right-4 sm:justify-end sm:gap-1.5"
    >
      <button
        type="button"
        onClick={onToggleMusic}
        aria-pressed={audioState.isPlaying}
        className="press-scale inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#F7D060] px-2.5 text-xs font-semibold text-[#070B19] hover:bg-[#ffe082] sm:px-3.5"
      >
        <SoundNoteGlyph className="h-4 w-4 shrink-0" />
        <span className="sm:hidden">{audioState.isPlaying ? 'Pause' : 'Music'}</span>
        <span className="hidden sm:inline">
          {audioState.isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSwitchTrack(nextTrack)}
        aria-label={`Switch music track, current track is ${
          audioState.track === 'music-box' ? 'Music Box' : 'Classic Auld Lang Syne'
        }`}
        className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/15 px-2.5 text-xs font-medium text-[#FAF6EE] hover:border-[#F7D060]/60 sm:px-3"
      >
        <span className="sm:hidden">
          {audioState.track === 'music-box' ? 'Box' : 'Classic'}
        </span>
        <span className="hidden sm:inline">
          {audioState.track === 'music-box' ? 'Track: Music Box' : 'Track: Classic'}
        </span>
      </button>

      <button
        type="button"
        onClick={onToggleSfx}
        aria-pressed={audioState.sfxEnabled}
        className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/15 px-2.5 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE] sm:px-3"
      >
        <span className="sm:hidden">{audioState.sfxEnabled ? 'SFX' : 'No SFX'}</span>
        <span className="hidden sm:inline">
          {audioState.sfxEnabled ? 'SFX On' : 'SFX Off'}
        </span>
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-pressed={audioState.isMuted}
        className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/15 px-2.5 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE] sm:px-3"
      >
        {audioState.isMuted ? 'Unmute' : 'Mute'}
      </button>

      <button
        type="button"
        onClick={onToggleMotion}
        aria-pressed={motionPaused}
        aria-label={motionPaused ? 'Resume motion animations' : 'Pause motion animations'}
        className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/15 px-2.5 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE] sm:px-3"
      >
        <span className="sm:hidden">{motionPaused ? 'Play FX' : 'Still'}</span>
        <span className="hidden sm:inline">
          {motionPaused ? 'Resume Motion' : 'Pause Motion'}
        </span>
      </button>
    </aside>
  )
}
