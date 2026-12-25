import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {
  CARD_FONTS,
  CARD_MOODS,
  QUICK_WISH_TEMPLATES,
  WAX_SEALS,
} from '../data/greetings'
import {
  buildShareUrl,
  type CardFontId,
  type CardMood,
  type GreetingCardData,
  type WaxSealId,
} from '../utils/cardParams'
import { renderCardToPngDataUrl } from '../utils/cardExport'
import { assetUrl } from '../utils/assetUrl'
import { celebrationAudio } from '../audio/celebrationAudio'
import { CardFiligree } from './GalaDecorations'
import { EnvelopeGlyph, SealIconById, SoundNoteGlyph } from './Icons'

interface StageKeepsakeProps {
  upcomingYear: number
  motionPaused: boolean
  card: GreetingCardData
  onChangeCard: (next: GreetingCardData) => void
  onOpenEditModal: () => void
  onNotify: (msg: string) => void
  onSparkBurst: (x?: number, y?: number) => void
}

export function StageKeepsake({
  upcomingYear,
  motionPaused,
  card,
  onChangeCard,
  onOpenEditModal,
  onNotify,
  onSparkBurst,
}: StageKeepsakeProps) {
  const cardStageRef = useRef<HTMLDivElement | null>(null)
  const rotateXTo = useRef<((val: number) => void) | null>(null)
  const rotateYTo = useRef<((val: number) => void) | null>(null)

  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'working' | 'done'>('idle')
  const [shareUrlPreview, setShareUrlPreview] = useState('')
  const [isReadingAloud, setIsReadingAloud] = useState(false)
  const [quoteIdx, setQuoteIdx] = useState(0)

  const activeMood =
    CARD_MOODS.find((m) => m.id === card.mood) ?? CARD_MOODS[0]!
  const activeFont =
    CARD_FONTS.find((f) => f.id === card.font) ?? CARD_FONTS[0]!

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  useGSAP(
    () => {
      if (motionPaused || !cardStageRef.current) {
        rotateXTo.current = null
        rotateYTo.current = null
        return
      }
      rotateXTo.current = gsap.quickTo(cardStageRef.current, 'rotationX', {
        duration: 0.35,
        ease: 'power3.out',
      })
      rotateYTo.current = gsap.quickTo(cardStageRef.current, 'rotationY', {
        duration: 0.35,
        ease: 'power3.out',
      })
    },
    { scope: cardStageRef, dependencies: [motionPaused], revertOnUpdate: true },
  )

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (motionPaused || e.pointerType !== 'mouse' || !cardStageRef.current) return
    const rect = cardStageRef.current.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    rotateYTo.current?.(relX * 7)
    rotateXTo.current?.(-relY * 7)
  }

  const handleCardPointerLeave = () => {
    rotateXTo.current?.(0)
    rotateYTo.current?.(0)
  }

  const updateMood = (mood: CardMood) => {
    onChangeCard({ ...card, mood, hasCustomParams: true })
  }

  const updateFont = (font: CardFontId) => {
    onChangeCard({ ...card, font, hasCustomParams: true })
  }

  const updateSeal = (seal: WaxSealId) => {
    celebrationAudio.playLightChime(2)
    onChangeCard({ ...card, seal, hasCustomParams: true })
  }

  const cycleSeal = (e?: React.MouseEvent<HTMLButtonElement>) => {
    const idx = WAX_SEALS.findIndex((s) => s.id === card.seal)
    const next = WAX_SEALS[(idx + 1) % WAX_SEALS.length] ?? WAX_SEALS[0]!
    updateSeal(next.id)
    if (e) onSparkBurst(e.clientX, e.clientY)
    onNotify(`Wax seal switched to ${next.label}`)
  }

  const cycleWishTemplate = () => {
    const nextIdx = (quoteIdx + 1) % QUICK_WISH_TEMPLATES.length
    setQuoteIdx(nextIdx)
    const tpl = QUICK_WISH_TEMPLATES[nextIdx]
    if (tpl) {
      onChangeCard({ ...card, msg: tpl.text, hasCustomParams: true })
    }
  }

  const handleCopyShareLink = async () => {
    const originAndPath = `${window.location.origin}${window.location.pathname}`
    const url = buildShareUrl(originAndPath, {
      to: card.to,
      from: card.from,
      msg: card.msg,
      mood: card.mood,
      font: card.font,
      seal: card.seal,
    })
    setShareUrlPreview(url)
    celebrationAudio.playEnvelopeOpen()

    try {
      await navigator.clipboard.writeText(url)
      setCopyStatus('copied')
      onNotify('Shareable greeting link copied to clipboard!')
      window.setTimeout(() => setCopyStatus('idle'), 3500)
    } catch {
      setCopyStatus('fallback')
    }
  }

  const handleDownloadPng = async () => {
    setDownloadStatus('working')
    const dataUrl = await renderCardToPngDataUrl({
      to: card.to,
      from: card.from,
      msg: card.msg,
      mood: card.mood,
      font: card.font,
      seal: card.seal,
      year: upcomingYear,
    })
    if (!dataUrl) {
      setDownloadStatus('idle')
      onNotify('Could not generate card PNG in this browser.')
      return
    }
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = `happy-new-year-${upcomingYear}-${card.to.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'card'}.png`
    link.click()
    celebrationAudio.playEnvelopeOpen()
    setDownloadStatus('done')
    onNotify('Downloaded your New Year keepsake card as PNG!')
    window.setTimeout(() => setDownloadStatus('idle'), 3000)
  }

  const handleShareWhatsApp = async () => {
    const originAndPath = `${window.location.origin}${window.location.pathname}`
    const shareUrl = buildShareUrl(originAndPath, {
      to: card.to,
      from: card.from,
      msg: card.msg,
      mood: card.mood,
      font: card.font,
      seal: card.seal,
    })

    const companionText = [
      `Happy New Year ${upcomingYear}!`,
      `I prepared a small New Year greeting card with fireworks, music, and a personal note just for you.`,
      `Open your card here: ${shareUrl}`,
      `With warm wishes,\n${card.from}`,
    ].join('\n\n')

    const dataUrl = await renderCardToPngDataUrl({
      to: card.to,
      from: card.from,
      msg: card.msg,
      mood: card.mood,
      font: card.font,
      seal: card.seal,
      year: upcomingYear,
    })

    // If browser supports sharing files (most mobile phones), attach PNG + text together
    if (dataUrl && typeof navigator !== 'undefined' && navigator.share && navigator.canShare) {
      try {
        const res = await fetch(dataUrl)
        const blob = await res.blob()
        const file = new File([blob], `happy-new-year-${upcomingYear}.png`, {
          type: 'image/png',
        })
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            text: companionText,
            files: [file],
          })
          onNotify('Shared your card to WhatsApp!')
          return
        }
      } catch {
        // Fall through to WhatsApp web/app text share
      }
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(companionText)}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    onNotify('Opened WhatsApp with your greeting message and card link!')
  }

  const handleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onNotify('Read Aloud voice is unavailable in this browser.')
      return
    }
    const synth = window.speechSynthesis
    if (isReadingAloud) {
      synth.cancel()
      setIsReadingAloud(false)
      return
    }
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(
      `Dear ${card.to}, ${card.msg}. Happy New Year ${upcomingYear}, warmly, ${card.from}.`,
    )
    utterance.rate = 0.96
    utterance.onend = () => setIsReadingAloud(false)
    utterance.onerror = () => setIsReadingAloud(false)
    setIsReadingAloud(true)
    synth.speak(utterance)
  }

  const bodySizeClass =
    card.font === 'great-vibes'
      ? 'text-2xl sm:text-3xl leading-snug'
      : card.font === 'dancing-script' || card.font === 'caveat'
        ? 'text-xl sm:text-2xl leading-relaxed'
        : 'text-lg sm:text-xl leading-relaxed'

  return (
    <section
      aria-labelledby="keepsake-heading"
      className="stage-enter mx-auto w-full max-w-[1040px] px-4 pb-10 pt-5 sm:px-6"
    >
      {/* Multi-Font Stage Header */}
      <div className="text-center">
        <p className="font-hand text-2xl font-semibold text-[#F472B6]">
          Keepsake Post · Stationery, Stamps &amp; Calligraphy
        </p>
        <h1
          id="keepsake-heading"
          className="font-editorial mt-1 text-4xl font-bold leading-tight text-[#FAF6EE] sm:text-5xl"
        >
          New Year Card for{' '}
          <span className="font-calligraphy block text-5xl font-normal text-[#F7D060] sm:text-6xl lg:inline">
            {card.to}
          </span>
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left: Stationery, Typography & Seal Studio */}
        <div className="relative space-y-4 rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md lg:col-span-5">
          <CardFiligree />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-xl font-bold text-[#FAF6EE]">
              Stationery &amp; Script
            </h2>
            <button
              type="button"
              onClick={onOpenEditModal}
              className="press-scale min-h-10 rounded-lg border border-[#F7D060]/50 bg-[#070B19] px-3 text-xs font-semibold text-[#F7D060] hover:bg-[#F7D060] hover:text-[#070B19]"
            >
              Edit Names &amp; Message
            </button>
          </div>

          {/* 4 Paper Themes */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]">
              1. Paper Style
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {CARD_MOODS.map((m) => {
                const selected = m.id === card.mood
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateMood(m.id)}
                    className={`press-scale min-h-11 rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                      selected
                        ? 'border-[#F7D060] bg-[#070B19] text-[#F7D060]'
                        : 'border-[#FAF6EE]/15 bg-[#070B19]/60 text-[#CBD5E8] hover:border-[#F7D060]/45'
                    }`}
                  >
                    {m.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {/* 5 Expressive Font Styles */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]">
              2. Typography Style
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-6">
              {CARD_FONTS.map((f, idx) => {
                const selected = f.id === card.font
                const spanClass =
                  idx < 3
                    ? 'sm:col-span-2'
                    : idx === 4
                      ? 'col-span-2 sm:col-span-3'
                      : 'sm:col-span-3'
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateFont(f.id)}
                    className={`press-scale min-h-11 rounded-xl border px-2.5 py-2 text-center ${spanClass} ${
                      selected
                        ? 'border-[#F7D060] bg-[#F7D060] text-[#070B19]'
                        : 'border-[#FAF6EE]/15 bg-[#070B19]/60 text-[#FAF6EE] hover:border-[#F7D060]/45'
                    }`}
                  >
                    <span className={`${f.className} block text-base leading-none`}>
                      {f.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {/* 4 Wax Seals */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]">
              3. Wax Seal Crest
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {WAX_SEALS.map((s) => {
                const selected = s.id === card.seal
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateSeal(s.id)}
                    className={`press-scale inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 text-xs font-medium ${
                      selected
                        ? 'border-[#F472B6] bg-[#F472B6]/20 text-[#FAF6EE]'
                        : 'border-[#FAF6EE]/15 bg-[#070B19]/60 text-[#CBD5E8] hover:border-[#F7D060]/45'
                    }`}
                  >
                    <SealIconById seal={s.id} className="h-4 w-4 text-[#F7D060]" />
                    <span>{s.label}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={cycleWishTemplate}
              className="press-scale min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19]/70 px-4 text-xs font-semibold text-[#FF9F45] hover:border-[#FF9F45]"
            >
              Cycle Heartfelt New Year Message
            </button>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="press-scale inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#F7D060] px-4 text-xs font-semibold text-[#070B19] hover:bg-[#ffe082]"
              >
                <EnvelopeGlyph className="h-4 w-4" />
                <span>
                  {copyStatus === 'copied' ? 'Link Copied!' : 'Copy Share Link'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleDownloadPng()}
                disabled={downloadStatus === 'working'}
                className="press-scale min-h-11 rounded-xl border border-[#F7D060]/45 bg-[#070B19] px-4 text-xs font-semibold text-[#FAF6EE] hover:border-[#F7D060] hover:text-[#F7D060]"
              >
                {downloadStatus === 'working'
                  ? 'Rendering PNG...'
                  : downloadStatus === 'done'
                    ? 'PNG Downloaded!'
                    : 'Download PNG Card'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleShareWhatsApp()}
              className="press-scale inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/55 bg-[#25D366]/18 px-4 text-xs font-semibold text-[#A7F3C4] hover:bg-[#25D366] hover:text-[#070B19]"
            >
              <span>Share on WhatsApp</span>
            </button>

            {shareUrlPreview && copyStatus === 'fallback' && (
              <div className="rounded-xl border border-[#F7D060]/35 bg-[#070B19] p-2.5">
                <label
                  htmlFor="keepsake-share-fallback"
                  className="block text-[11px] font-medium text-[#F7D060]"
                >
                  Copy personalized URL:
                </label>
                <input
                  id="keepsake-share-fallback"
                  type="text"
                  readOnly
                  value={shareUrlPreview}
                  onFocus={(e) => e.currentTarget.select()}
                  className="mt-1 min-h-10 w-full rounded-lg border border-[#FAF6EE]/15 bg-[#0F162E] px-2.5 text-xs text-[#FAF6EE]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Tactile Keepsake Greeting Card */}
        <div className="lg:col-span-7">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]">
              Live Keepsake Card ({activeMood.label} · {activeFont.label})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReadAloud}
                className="press-scale inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#FAF6EE]/18 bg-[#0F162E] px-3 text-xs font-medium text-[#FAF6EE] hover:border-[#F7D060]"
              >
                <SoundNoteGlyph className="h-3.5 w-3.5 text-[#F7D060]" />
                <span>{isReadingAloud ? 'Stop Voice' : 'Read Aloud'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  celebrationAudio.playEnvelopeOpen()
                  setIsEnvelopeOpen((prev) => !prev)
                }}
                className="press-scale min-h-10 rounded-lg border border-[#F7D060]/40 bg-[#0F162E] px-3 text-xs font-medium text-[#F7D060] hover:border-[#F7D060]"
              >
                {isEnvelopeOpen ? 'Seal Envelope' : 'Unseal Envelope'}
              </button>
            </div>
          </div>

          <div
            ref={cardStageRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={{ transformStyle: 'preserve-3d' }}
            className={`relative rounded-2xl border-2 ${activeMood.borderClass} ${activeMood.cardBgClass} p-6 shadow-2xl sm:p-8`}
          >
            {/* Top Postmark & Animated Fireworks Postage Stamp */}
            <div
              className={`flex flex-wrap items-start justify-between gap-4 border-b pb-5 ${activeMood.dividerClass}`}
            >
              <div>
                <span
                  className={`font-clock inline-block -rotate-2 rounded-md border px-2.5 py-1 text-[11px] font-semibold tracking-wider ${activeMood.borderClass}`}
                  style={{ color: activeMood.accentHex }}
                >
                  HAPPY NEW YEAR · JAN 01 · {upcomingYear}
                </span>
                <p className={`mt-2 text-xs font-medium ${activeMood.mutedColorClass}`}>
                  Air Mail Keepsake · Click wax seal below to switch crest
                </p>
              </div>

              {/* Animated Fireworks Postage Stamp */}
              <div className="stamp-frame shrink-0 rotate-2">
                <img
                  src={assetUrl('media/fireworks-loop.gif')}
                  alt="Animated New Year fireworks postage stamp"
                  width={80}
                  height={64}
                  className="h-14 w-16 rounded-sm object-cover"
                />
              </div>
            </div>

            {isEnvelopeOpen ? (
              <div className="py-6">
                <p
                  className={`${activeFont.className} text-4xl font-semibold sm:text-5xl`}
                  style={{ color: activeMood.accentHex }}
                >
                  Dear {card.to},
                </p>

                <p
                  className={`${activeFont.className} ${bodySizeClass} mt-5 min-h-28 whitespace-pre-line ${activeMood.textColorClass}`}
                >
                  {card.msg}
                </p>

                <div
                  className={`mt-7 flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${activeMood.dividerClass}`}
                >
                  <div>
                    <p className={`text-xs uppercase tracking-widest ${activeMood.mutedColorClass}`}>
                      Celebration Toast · {upcomingYear}
                    </p>
                    <p
                      className={`${activeFont.className} mt-1 text-3xl leading-snug sm:text-4xl`}
                      style={{ color: activeMood.accentHex }}
                    >
                      Warmly,
                      <br />
                      {card.from}
                    </p>
                  </div>

                  {/* Interactive Cyclable Wax Seal */}
                  <button
                    type="button"
                    onClick={(e) => cycleSeal(e)}
                    aria-label="Cycle wax seal emblem"
                    title="Tap to change wax seal emblem"
                    className={`press-scale flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-lg ${activeMood.sealBgClass}`}
                    style={{ color: activeMood.accentHex }}
                  >
                    <SealIconById seal={card.seal} className="h-7 w-7" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex min-h-64 flex-col items-center justify-center py-8 text-center">
                <button
                  type="button"
                  onClick={(e) => cycleSeal(e)}
                  aria-label="Cycle wax seal emblem"
                  className={`press-scale flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-lg ${activeMood.sealBgClass}`}
                  style={{ color: activeMood.accentHex }}
                >
                  <SealIconById seal={card.seal} className="h-8 w-8" />
                </button>
                <p
                  className={`${activeFont.className} mt-4 text-4xl`}
                  style={{ color: activeMood.accentHex }}
                >
                  For {card.to}
                </p>
                <p className={`mt-1 text-sm ${activeMood.mutedColorClass}`}>
                  Sealed with New Year wishes from {card.from}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    celebrationAudio.playEnvelopeOpen()
                    setIsEnvelopeOpen(true)
                  }}
                  className="press-scale mt-5 min-h-11 rounded-xl bg-[#F7D060] px-5 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
                >
                  Tap to Unseal Card
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
