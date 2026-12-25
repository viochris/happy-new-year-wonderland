import { assetUrl } from '../utils/assetUrl'

export type MusicTrackId = 'music-box' | 'midnight-waltz' | 'classic-auld'

export const TRACK_LABELS: Record<MusicTrackId, string> = {
  'music-box': 'Auld Lang Syne (Music Box)',
  'midnight-waltz': 'Midnight Starlight Waltz',
  'classic-auld': 'Classic Auld Lang Syne',
}

export interface AudioStateSnapshot {
  isPlaying: boolean
  track: MusicTrackId
  sfxEnabled: boolean
  isMuted: boolean
}

interface NoteEvent {
  freq: number
  beats: number
}

const AULD_LANG_SYNE_MELODY: readonly NoteEvent[] = [
  { freq: 261.63, beats: 1 },
  { freq: 349.23, beats: 1.5 },
  { freq: 349.23, beats: 0.5 },
  { freq: 349.23, beats: 1 },
  { freq: 440.0, beats: 1 },
  { freq: 392.0, beats: 1.5 },
  { freq: 349.23, beats: 0.5 },
  { freq: 392.0, beats: 1 },
  { freq: 440.0, beats: 1 },
  { freq: 349.23, beats: 1.5 },
  { freq: 349.23, beats: 0.5 },
  { freq: 440.0, beats: 1 },
  { freq: 523.25, beats: 1 },
  { freq: 587.33, beats: 3 },
  { freq: 587.33, beats: 1 },
  { freq: 523.25, beats: 1.5 },
  { freq: 440.0, beats: 0.5 },
  { freq: 440.0, beats: 1 },
  { freq: 349.23, beats: 1 },
  { freq: 392.0, beats: 1.5 },
  { freq: 349.23, beats: 0.5 },
  { freq: 392.0, beats: 1 },
  { freq: 440.0, beats: 1 },
  { freq: 349.23, beats: 1.5 },
  { freq: 293.66, beats: 0.5 },
  { freq: 293.66, beats: 1 },
  { freq: 261.63, beats: 1 },
  { freq: 349.23, beats: 3 },
  { freq: 587.33, beats: 1 },
  { freq: 523.25, beats: 1.5 },
  { freq: 440.0, beats: 0.5 },
  { freq: 440.0, beats: 1 },
  { freq: 349.23, beats: 1 },
  { freq: 392.0, beats: 1.5 },
  { freq: 349.23, beats: 0.5 },
  { freq: 392.0, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 523.25, beats: 1.5 },
  { freq: 440.0, beats: 0.5 },
  { freq: 440.0, beats: 1 },
  { freq: 523.25, beats: 1 },
  { freq: 587.33, beats: 3 },
  { freq: 698.46, beats: 1 },
  { freq: 523.25, beats: 1.5 },
  { freq: 440.0, beats: 0.5 },
  { freq: 440.0, beats: 1 },
  { freq: 349.23, beats: 1 },
  { freq: 392.0, beats: 1.5 },
  { freq: 349.23, beats: 0.5 },
  { freq: 392.0, beats: 1 },
  { freq: 440.0, beats: 1 },
  { freq: 349.23, beats: 1.5 },
  { freq: 293.66, beats: 0.5 },
  { freq: 293.66, beats: 1 },
  { freq: 261.63, beats: 1 },
  { freq: 349.23, beats: 3 },
]

// Original gentle 3/4 Midnight Starlight Waltz melody
const MIDNIGHT_WALTZ_MELODY: readonly NoteEvent[] = [
  { freq: 392.0, beats: 1 },
  { freq: 493.88, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 783.99, beats: 2 },
  { freq: 659.25, beats: 1 },
  { freq: 587.33, beats: 2 },
  { freq: 493.88, beats: 1 },
  { freq: 440.0, beats: 3 },
  { freq: 349.23, beats: 1 },
  { freq: 440.0, beats: 1 },
  { freq: 523.25, beats: 1 },
  { freq: 659.25, beats: 2 },
  { freq: 587.33, beats: 1 },
  { freq: 523.25, beats: 2 },
  { freq: 440.0, beats: 1 },
  { freq: 392.0, beats: 3 },
  { freq: 523.25, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 783.99, beats: 1 },
  { freq: 880.0, beats: 2 },
  { freq: 783.99, beats: 1 },
  { freq: 659.25, beats: 1.5 },
  { freq: 587.33, beats: 0.5 },
  { freq: 523.25, beats: 1 },
  { freq: 587.33, beats: 3 },
  { freq: 493.88, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 587.33, beats: 2 },
  { freq: 493.88, beats: 1 },
  { freq: 392.0, beats: 3 },
]

// Pentatonic bell notes for the 12 interactive bistro string lights
const BISTRO_CHIME_SCALE = [
  523.25, 587.33, 659.25, 783.99, 880.0, 1046.5,
  1174.66, 1318.51, 1046.5, 880.0, 783.99, 659.25,
]

class CelebrationAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private musicGain: GainNode | null = null
  private sfxGain: GainNode | null = null
  private oggElement: HTMLAudioElement | null = null

  private isPlaying = false
  private track: MusicTrackId = 'music-box'
  private sfxEnabled = true
  private isMuted = false

  private schedulerTimer: number | null = null
  private noteIndex = 0
  private nextNoteTime = 0
  private listeners = new Set<(state: AudioStateSnapshot) => void>()

  public subscribe(listener: (state: AudioStateSnapshot) => void): () => void {
    this.listeners.add(listener)
    listener(this.getSnapshot())
    return () => {
      this.listeners.delete(listener)
    }
  }

  public getSnapshot(): AudioStateSnapshot {
    return {
      isPlaying: this.isPlaying,
      track: this.track,
      sfxEnabled: this.sfxEnabled,
      isMuted: this.isMuted,
    }
  }

  private emit(): void {
    const snap = this.getSnapshot()
    this.listeners.forEach((cb) => cb(snap))
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtx) return null

    if (!this.ctx) {
      this.ctx = new AudioCtx()
      const compressor = this.ctx.createDynamicsCompressor()
      compressor.threshold.value = -10
      compressor.knee.value = 12
      compressor.ratio.value = 4
      compressor.attack.value = 0.005
      compressor.release.value = 0.12
      compressor.connect(this.ctx.destination)

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.isMuted ? 0 : 1.0
      this.masterGain.connect(compressor)

      this.musicGain = this.ctx.createGain()
      this.musicGain.gain.value = 0.95
      this.musicGain.connect(this.masterGain)

      this.sfxGain = this.ctx.createGain()
      this.sfxGain.gain.value = 1.0
      this.sfxGain.connect(this.masterGain)
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public unlockAndStartMusic(): void {
    this.ensureContext()
    this.isMuted = false
    this.updateMasterVolume()
    void this.startMusic()
  }

  public async startMusic(): Promise<void> {
    const ctx = this.ensureContext()
    this.isPlaying = true
    this.emit()

    if (this.track === 'classic-auld') {
      this.stopSynthLoop()
      const started = await this.startOggTrack()
      if (!started && ctx) {
        this.track = 'music-box'
        this.noteIndex = 0
        this.startSynthLoop(ctx, AULD_LANG_SYNE_MELODY, 0.56)
        this.emit()
      }
      return
    }

    this.pauseOggTrack()
    if (ctx) {
      this.noteIndex = 0
      const melody =
        this.track === 'midnight-waltz'
          ? MIDNIGHT_WALTZ_MELODY
          : AULD_LANG_SYNE_MELODY
      const tempo = this.track === 'midnight-waltz' ? 0.48 : 0.56
      this.startSynthLoop(ctx, melody, tempo)
    }
  }

  public pauseMusic(): void {
    this.isPlaying = false
    this.stopSynthLoop()
    this.pauseOggTrack()
    this.emit()
  }

  public toggleMusic(): void {
    if (this.isPlaying) {
      this.pauseMusic()
    } else {
      void this.startMusic()
    }
  }

  public async switchTrack(nextTrack: MusicTrackId): Promise<void> {
    this.track = nextTrack
    this.emit()
    if (this.isPlaying) {
      await this.startMusic()
    }
  }

  public cycleTrackAndPlay(): MusicTrackId {
    const order: readonly MusicTrackId[] = [
      'music-box',
      'midnight-waltz',
      'classic-auld',
    ]
    const idx = order.indexOf(this.track)
    const next = order[(idx + 1) % order.length] ?? 'music-box'
    this.isMuted = false
    this.updateMasterVolume()
    this.track = next
    this.emit()
    void this.startMusic()
    return next
  }

  public toggleSfx(): void {
    this.sfxEnabled = !this.sfxEnabled
    this.emit()
  }

  public toggleMute(): void {
    this.isMuted = !this.isMuted
    this.updateMasterVolume()
    if (this.oggElement) {
      this.oggElement.muted = this.isMuted
    }
    this.emit()
  }

  private updateMasterVolume(): void {
    if (!this.masterGain || !this.ctx) return
    this.masterGain.gain.setTargetAtTime(
      this.isMuted ? 0 : 1.0,
      this.ctx.currentTime,
      0.04,
    )
  }

  private async startOggTrack(): Promise<boolean> {
    try {
      if (!this.oggElement) {
        this.oggElement = new Audio(assetUrl('audio/auld-lang-syne.ogg'))
        this.oggElement.loop = true
        this.oggElement.volume = 0.95
      }
      this.oggElement.muted = this.isMuted
      await this.oggElement.play()
      return true
    } catch {
      return false
    }
  }

  private pauseOggTrack(): void {
    if (this.oggElement && !this.oggElement.paused) {
      this.oggElement.pause()
    }
  }

  private startSynthLoop(
    ctx: AudioContext,
    melody: readonly NoteEvent[],
    tempoSecPerBeat: number,
  ): void {
    this.stopSynthLoop()
    this.nextNoteTime = ctx.currentTime + 0.08
    const activeTrack = this.track

    const tick = () => {
      if (!this.isPlaying || this.track !== activeTrack || !this.ctx) return
      while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
        const note = melody[this.noteIndex]
        if (note) {
          this.scheduleMusicBoxNote(
            note.freq,
            this.nextNoteTime,
            note.beats * tempoSecPerBeat,
          )
          this.nextNoteTime += note.beats * tempoSecPerBeat
        }
        this.noteIndex = (this.noteIndex + 1) % melody.length
      }
      this.schedulerTimer = window.setTimeout(tick, 90)
    }

    tick()
  }

  private stopSynthLoop(): void {
    if (this.schedulerTimer !== null) {
      window.clearTimeout(this.schedulerTimer)
      this.schedulerTimer = null
    }
  }

  private scheduleMusicBoxNote(
    freq: number,
    startTime: number,
    duration: number,
  ): void {
    if (!this.ctx || !this.musicGain) return
    const osc = this.ctx.createOscillator()
    const overtone = this.ctx.createOscillator()
    const pad = this.ctx.createOscillator()
    const env = this.ctx.createGain()
    const padEnv = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, startTime)

    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, startTime)

    pad.type = 'sine'
    pad.frequency.setValueAtTime(freq * 0.5, startTime)

    env.gain.setValueAtTime(0.0001, startTime)
    env.gain.linearRampToValueAtTime(0.48, startTime + 0.015)
    env.gain.exponentialRampToValueAtTime(
      0.001,
      startTime + Math.max(0.45, duration * 1.4),
    )

    padEnv.gain.setValueAtTime(0.0001, startTime)
    padEnv.gain.linearRampToValueAtTime(0.14, startTime + 0.08)
    padEnv.gain.exponentialRampToValueAtTime(0.001, startTime + duration + 0.35)

    const overtoneGain = this.ctx.createGain()
    overtoneGain.gain.value = 0.26

    osc.connect(env)
    overtone.connect(overtoneGain)
    overtoneGain.connect(env)
    env.connect(this.musicGain)

    pad.connect(padEnv)
    padEnv.connect(this.musicGain)

    osc.start(startTime)
    overtone.start(startTime)
    pad.start(startTime)

    const stopAt = startTime + Math.max(0.6, duration + 0.5)
    osc.stop(stopAt)
    overtone.stop(stopAt)
    pad.stop(stopAt)
  }

  private canPlaySfx(): boolean {
    return this.sfxEnabled && !this.isMuted
  }

  public playLightChime(index: number): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const freq = BISTRO_CHIME_SCALE[index % BISTRO_CHIME_SCALE.length] ?? 659.25
    const osc = ctx.createOscillator()
    const shimmer = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    shimmer.type = 'triangle'
    shimmer.frequency.setValueAtTime(freq * 2, now)

    const shimmerGain = ctx.createGain()
    shimmerGain.gain.value = 0.14

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.32, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55)

    osc.connect(gain)
    shimmer.connect(shimmerGain)
    shimmerGain.connect(gain)
    gain.connect(this.sfxGain)

    osc.start(now)
    shimmer.start(now)
    osc.stop(now + 0.58)
    shimmer.stop(now + 0.58)
  }

  public playCrystalDrop(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const cascade = [1046.5, 987.77, 880.0, 783.99, 659.25, 523.25]
    cascade.forEach((freq, i) => {
      const t = now + i * 0.08
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.linearRampToValueAtTime(0.17, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65)
      osc.connect(gain)
      gain.connect(this.sfxGain!)
      osc.start(t)
      osc.stop(t + 0.68)
    })
  }

  public playFireworkLaunch(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(340, now)
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.24)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.09, now + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)
    osc.connect(gain)
    gain.connect(this.sfxGain)
    osc.start(now)
    osc.stop(now + 0.3)
  }

  public playFireworkBurst(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const thump = ctx.createOscillator()
    const thumpGain = ctx.createGain()
    thump.type = 'triangle'
    thump.frequency.setValueAtTime(140, now)
    thump.frequency.exponentialRampToValueAtTime(42, now + 0.25)
    thumpGain.gain.setValueAtTime(0.45, now)
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)
    thump.connect(thumpGain)
    thumpGain.connect(this.sfxGain)
    thump.start(now)
    thump.stop(now + 0.3)

    const bufferSize = Math.floor(ctx.sampleRate * 0.38)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.8)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(2200, now)
    filter.Q.setValueAtTime(0.9, now)

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.38, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(this.sfxGain)
    noise.start(now)
  }

  public playMidnightCelebration(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const pop = ctx.createOscillator()
    const popGain = ctx.createGain()
    pop.type = 'sine'
    pop.frequency.setValueAtTime(180, now)
    pop.frequency.exponentialRampToValueAtTime(520, now + 0.07)
    popGain.gain.setValueAtTime(0.32, now)
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
    pop.connect(popGain)
    popGain.connect(this.sfxGain)
    pop.start(now)
    pop.stop(now + 0.12)

    const fizzLen = Math.floor(ctx.sampleRate * 0.65)
    const fizzBuf = ctx.createBuffer(1, fizzLen, ctx.sampleRate)
    const fizzData = fizzBuf.getChannelData(0)
    for (let i = 0; i < fizzLen; i++) {
      fizzData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / fizzLen, 1.5)
    }
    const fizzSrc = ctx.createBufferSource()
    fizzSrc.buffer = fizzBuf
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.setValueAtTime(3400, now + 0.08)
    const fizzGain = ctx.createGain()
    fizzGain.gain.setValueAtTime(0.16, now + 0.08)
    fizzGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72)
    fizzSrc.connect(hp)
    hp.connect(fizzGain)
    fizzGain.connect(this.sfxGain)
    fizzSrc.start(now + 0.08)

    const chimes = [523.25, 659.25, 783.99, 1046.5]
    chimes.forEach((freq, idx) => {
      const start = now + 0.14 + idx * 0.11
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(0.22, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.25)
      osc.connect(gain)
      gain.connect(this.sfxGain!)
      osc.start(start)
      osc.stop(start + 1.3)
    })
  }

  public playLanternWhoosh(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const len = Math.floor(ctx.sampleRate * 0.45)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI)
    }
    const src = ctx.createBufferSource()
    src.buffer = buf
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.setValueAtTime(320, now)
    bp.frequency.exponentialRampToValueAtTime(920, now + 0.4)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.28, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45)
    src.connect(bp)
    bp.connect(gain)
    gain.connect(this.sfxGain)
    src.start(now)
  }

  public playEnvelopeOpen(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const notes = [440, 554.37, 659.25]
    notes.forEach((freq, i) => {
      const start = now + i * 0.06
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(0.3, start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.48)
      osc.connect(gain)
      gain.connect(this.sfxGain!)
      osc.start(start)
      osc.stop(start + 0.5)
    })
  }

  public playMascotChime(): void {
    if (!this.canPlaySfx()) return
    const ctx = this.ensureContext()
    if (!ctx || !this.sfxGain) return

    const now = ctx.currentTime
    const notes = [587.33, 739.99, 880, 1174.66]
    notes.forEach((freq, i) => {
      const start = now + i * 0.055
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(0.28, start + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36)
      osc.connect(gain)
      gain.connect(this.sfxGain!)
      osc.start(start)
      osc.stop(start + 0.38)
    })
  }
}

export const celebrationAudio = new CelebrationAudioEngine()
