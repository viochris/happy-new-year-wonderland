import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CARD_MOODS, QUICK_WISH_TEMPLATES } from '../data/greetings'
import {
  buildShareUrl,
  type CardMood,
  type GreetingCardData,
} from '../utils/cardParams'
import { celebrationAudio } from '../audio/celebrationAudio'
import { EnvelopeGlyph, WaxSealGlyph } from './Icons'

interface CardMakerProps {
  upcomingYear: number
  motionPaused: boolean
  onApplyPreviewGreeting: (card: GreetingCardData) => void
}

export function CardMaker({
  upcomingYear,
  motionPaused,
  onApplyPreviewGreeting,
}: CardMakerProps) {
  const cardStageRef = useRef<HTMLDivElement | null>(null)
  const rotateXTo = useRef<((val: number) => void) | null>(null)
  const rotateYTo = useRef<((val: number) => void) | null>(null)

  const [toName, setToName] = useState('Maya')
  const [fromName, setFromName] = useState('Alex')
  const [mood, setMood] = useState<CardMood>('midnight-gold')
  const [message, setMessage] = useState(QUICK_WISH_TEMPLATES[0]!.text)
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(true)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const [shareUrlPreview, setShareUrlPreview] = useState<string>('')
  const [formError, setFormError] = useState<string | null>(null)

  const activeMood = CARD_MOODS.find((m) => m.id === mood) ?? CARD_MOODS[0]!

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
    rotateYTo.current?.(relX * 8)
    rotateXTo.current?.(-relY * 8)
  }

  const handleCardPointerLeave = () => {
    rotateXTo.current?.(0)
    rotateYTo.current?.(0)
  }

  const buildCurrentShareUrl = (): string => {
    const originAndPath = `${window.location.origin}${window.location.pathname}`
    return buildShareUrl(originAndPath, {
      to: toName,
      from: fromName,
      msg: message,
      mood,
    })
  }

  const validateCard = (): boolean => {
    if (!toName.trim() || !fromName.trim() || !message.trim()) {
      setFormError('Please fill in To, From, and your New Year message before sharing.')
      return false
    }
    setFormError(null)
    return true
  }

  const handleCopyShareLink = async () => {
    if (!validateCard()) return
    const url = buildCurrentShareUrl()
    setShareUrlPreview(url)
    celebrationAudio.playEnvelopeOpen()

    try {
      await navigator.clipboard.writeText(url)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 3500)
    } catch {
      setCopyStatus('fallback')
    }
  }

  const handlePreviewRecipient = () => {
    if (!validateCard()) return
    celebrationAudio.playMidnightCelebration()
    onApplyPreviewGreeting({
      to: toName.trim(),
      from: fromName.trim(),
      msg: message.trim(),
      mood,
      hasCustomParams: true,
    })
    document.getElementById('sky')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleToggleSeal = () => {
    celebrationAudio.playEnvelopeOpen()
    setIsEnvelopeOpen((prev) => !prev)
  }

  return (
    <section
      id="card-maker"
      aria-labelledby="card-maker-heading"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium tracking-wide text-[#F472B6]">
          Personalized Keepsake Studio
        </p>
        <h2
          id="card-maker-heading"
          className="font-display mt-2 text-4xl font-semibold text-[#FAF6EE] sm:text-5xl"
        >
          Craft &amp; Share a{' '}
          <span className="italic text-[#F7D060]">New Year Card</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#CBD5E8]">
          Write a personal note, pick a midnight stationery mood, and copy a link that
          greets your recipient by name as soon as they arrive.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Stationery Editor */}
        <div className="space-y-5 rounded-2xl border border-[#FAF6EE]/14 bg-[#0F162E] p-6 sm:p-7 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="card-to"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                To
              </label>
              <input
                id="card-to"
                type="text"
                maxLength={48}
                value={toName}
                onChange={(e) => {
                  setToName(e.target.value)
                  if (formError) setFormError(null)
                }}
                placeholder="Recipient name"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
              />
            </div>

            <div>
              <label
                htmlFor="card-from"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                From
              </label>
              <input
                id="card-from"
                type="text"
                maxLength={48}
                value={fromName}
                onChange={(e) => {
                  setFromName(e.target.value)
                  if (formError) setFormError(null)
                }}
                placeholder="Your name"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
              />
            </div>
          </div>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]">
              Card Mood
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {CARD_MOODS.map((item) => {
                const selected = item.id === mood
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setMood(item.id)}
                    className={`press-scale flex min-h-12 flex-col items-start rounded-xl border px-3.5 py-2.5 text-left ${
                      selected
                        ? 'border-[#F7D060] bg-[#070B19]'
                        : 'border-[#FAF6EE]/15 bg-[#070B19]/50 hover:border-[#F7D060]/45'
                    }`}
                  >
                    <span
                      className="text-xs font-semibold"
                      style={{ color: item.accentHex }}
                    >
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="card-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                Heartfelt Message
              </label>
              <span className="text-xs text-[#CBD5E8]">{message.length}/240</span>
            </div>
            <textarea
              id="card-message"
              rows={4}
              maxLength={240}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (formError) setFormError(null)
              }}
              placeholder="Write your New Year wishes..."
              className="mt-1.5 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm leading-relaxed text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
            />

            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_WISH_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() => {
                    setMessage(tpl.text)
                    setFormError(null)
                  }}
                  className="press-scale min-h-10 rounded-lg border border-[#FAF6EE]/15 bg-[#070B19]/75 px-3 py-1.5 text-xs font-medium text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE]"
                >
                  Use: {tpl.label}
                </button>
              ))}
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-[#F472B6]">
              {formError}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="press-scale inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#F7D060] px-5 py-3 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
            >
              <EnvelopeGlyph className="h-4 w-4" />
              <span>
                {copyStatus === 'copied'
                  ? 'Shareable Link Copied!'
                  : 'Copy Shareable Greeting Link'}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePreviewRecipient}
              className="press-scale inline-flex min-h-12 items-center justify-center rounded-xl border border-[#F7D060]/45 bg-[#070B19] px-4 py-3 text-sm font-semibold text-[#FAF6EE] hover:border-[#F7D060] hover:text-[#F7D060]"
            >
              Preview Recipient View
            </button>
          </div>

          {shareUrlPreview && copyStatus === 'fallback' && (
            <div className="rounded-xl border border-[#F7D060]/35 bg-[#070B19] p-3">
              <label
                htmlFor="share-url-fallback"
                className="block text-xs font-medium text-[#F7D060]"
              >
                Copy your personalized link below:
              </label>
              <input
                id="share-url-fallback"
                type="text"
                readOnly
                value={shareUrlPreview}
                onFocus={(e) => e.currentTarget.select()}
                className="mt-1.5 min-h-10 w-full rounded-lg border border-[#FAF6EE]/15 bg-[#0F162E] px-3 text-xs text-[#FAF6EE]"
              />
            </div>
          )}
        </div>

        {/* Right Live Animated Greeting Card Preview */}
        <div className="lg:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]">
              Live Keepsake Card Preview
            </span>
            <button
              type="button"
              onClick={handleToggleSeal}
              className="press-scale min-h-11 rounded-lg border border-[#FAF6EE]/15 px-3.5 text-xs font-medium text-[#F7D060] hover:border-[#F7D060]/60"
            >
              {isEnvelopeOpen ? 'Seal Envelope' : 'Unseal Envelope Preview'}
            </button>
          </div>

          <div
            ref={cardStageRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={{ transformStyle: 'preserve-3d' }}
            className={`relative rounded-2xl border ${activeMood.borderClass} bg-gradient-to-br ${activeMood.cardGradient} p-7 shadow-2xl sm:p-9`}
          >
            {/* Postmark & Seal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#FAF6EE]/12 pb-5">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: activeMood.accentHex }}
                >
                  {activeMood.label}
                </p>
                <p className="font-clock mt-1 text-xs text-[#CBD5E8]">
                  POSTMARK · JAN 01 · {upcomingYear}
                </p>
              </div>

              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FAF6EE]/20 bg-[#070B19]/70"
                style={{ color: activeMood.sealColor }}
              >
                <WaxSealGlyph className="h-6 w-6" />
              </div>
            </div>

            {isEnvelopeOpen ? (
              <div className="py-7">
                <p className="font-display text-3xl font-semibold text-[#FAF6EE] sm:text-4xl">
                  Dear{' '}
                  <span className="italic" style={{ color: activeMood.accentHex }}>
                    {toName.trim() || 'Friend'}
                  </span>
                  ,
                </p>

                <p className="mt-5 min-h-24 text-base leading-relaxed text-[#FAF6EE] sm:text-lg">
                  {message.trim() || 'Your heartfelt New Year wish will appear here.'}
                </p>

                <div className="mt-8 flex items-end justify-between border-t border-[#FAF6EE]/12 pt-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#CBD5E8]">
                      Happy New Year {upcomingYear}
                    </p>
                    <p
                      className="font-display mt-1 text-2xl italic"
                      style={{ color: activeMood.accentHex }}
                    >
                      Warmly, {fromName.trim() || 'Someone who cares'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex min-h-64 flex-col items-center justify-center py-8 text-center">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FAF6EE]/25 bg-[#070B19]/80"
                  style={{ color: activeMood.sealColor }}
                >
                  <WaxSealGlyph className="h-8 w-8" />
                </div>
                <p className="font-display mt-5 text-3xl font-semibold italic text-[#FAF6EE]">
                  For {toName.trim() || 'Friend'}
                </p>
                <p className="mt-2 text-sm text-[#CBD5E8]">
                  Sealed with New Year wishes from {fromName.trim() || 'Alex'}.
                </p>
                <button
                  type="button"
                  onClick={handleToggleSeal}
                  className="press-scale mt-6 min-h-11 rounded-xl bg-[#F7D060] px-5 py-2.5 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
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
