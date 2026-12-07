import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SKY_ENVELOPE_WISHES, type SkyEnvelopeWish } from '../data/greetings'
import { assetUrl } from '../utils/assetUrl'
import { celebrationAudio } from '../audio/celebrationAudio'
import {
  clearUserWishes,
  loadUserWishes,
  saveUserWishes,
  type UserWish,
} from '../utils/wishesStorage'
import { CloseCrossGlyph, LanternGlyph, WaxSealGlyph } from './Icons'

interface WishingLanternsProps {
  motionPaused: boolean
  onLanternBurst: () => void
}

export function WishingLanterns({
  motionPaused,
  onLanternBurst,
}: WishingLanternsProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  const [selectedEnvelope, setSelectedEnvelope] = useState<SkyEnvelopeWish | null>(
    null,
  )
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const [userWishes, setUserWishes] = useState<UserWish[]>(() => loadUserWishes())

  const [authorInput, setAuthorInput] = useState('')
  const [wishInput, setWishInput] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [formNotice, setFormNotice] = useState<string | null>(null)

  // Gentle floating bob for sky lanterns when motion is active
  useGSAP(
    () => {
      if (motionPaused) return
      const lanterns = gsap.utils.toArray<HTMLElement>('.sky-lantern-card')
      lanterns.forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -8 : 8,
          duration: 2.8 + (idx % 3) * 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    },
    { scope: sectionRef, dependencies: [motionPaused, userWishes.length], revertOnUpdate: true },
  )

  useEffect(() => {
    if (!selectedEnvelope) return
    modalCloseBtnRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEnvelope(null)
        lastTriggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedEnvelope])

  const openEnvelope = (
    item: SkyEnvelopeWish,
    triggerEl: HTMLButtonElement | null,
  ) => {
    lastTriggerRef.current = triggerEl
    setSelectedEnvelope(item)
    setOpenedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]))
    celebrationAudio.playEnvelopeOpen()
    onLanternBurst()
  }

  const closeEnvelope = () => {
    setSelectedEnvelope(null)
    lastTriggerRef.current?.focus()
  }

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanText = wishInput.trim()
    const cleanAuthor = authorInput.trim() || 'A Rooftop Guest'

    if (!cleanText) {
      setFormError('Please write a New Year wish before releasing your lantern.')
      setFormNotice(null)
      return
    }
    if (cleanText.length > 160) {
      setFormError('Please keep your sky wish within 160 characters.')
      setFormNotice(null)
      return
    }

    const nextWish: UserWish = {
      id: `wish-${Date.now()}`,
      author: cleanAuthor.slice(0, 36),
      text: cleanText,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    }

    const nextList = [nextWish, ...userWishes].slice(0, 24)
    setUserWishes(nextList)
    saveUserWishes(nextList)
    setWishInput('')
    setFormError(null)
    setFormNotice('Your glowing lantern has risen into the night sky and been saved.')
    celebrationAudio.playLanternWhoosh()
    onLanternBurst()
  }

  const handleClearWishes = () => {
    setUserWishes([])
    clearUserWishes()
    setFormNotice('Cleared your saved sky lanterns from this browser.')
  }

  return (
    <section
      ref={sectionRef}
      id="lanterns"
      aria-labelledby="lanterns-heading"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium tracking-wide text-[#FF9F45]">
          Floating Sky Lanterns &amp; Midnight Envelopes
        </p>
        <h2
          id="lanterns-heading"
          className="font-display mt-2 text-4xl font-semibold text-[#FAF6EE] sm:text-5xl"
        >
          Unseal a Lantern,{' '}
          <span className="italic text-[#F7D060]">Release a Wish</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#CBD5E8]">
          Click any glowing lantern below to unseal its keepsake wish, or send your
          own hope drifting upward into the sky.
        </p>
      </div>

      {/* Organic Staggered Lantern Gallery */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKY_ENVELOPE_WISHES.map((item) => {
          const isOpened = openedIds.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openEnvelope(item, e.currentTarget)}
              className={`sky-lantern-card press-scale hover-lift flex min-h-40 flex-col justify-between rounded-2xl border p-6 text-left ${item.offsetClass} ${
                isOpened
                  ? 'border-[#F7D060]/60 bg-[#0F162E]'
                  : 'border-[#FF9F45]/35 bg-[#0F162E]/85 hover:border-[#F7D060]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="lantern-shimmer flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF9F45]/15 text-[#FF9F45]">
                  <LanternGlyph className="h-6 w-6" />
                </span>
                <span className="text-xs font-medium text-[#F7D060]">
                  {isOpened ? 'Unsealed' : 'Click to Release'}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#CBD5E8]">
                  {item.label}
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#FAF6EE]">
                  {item.title}
                </h3>
              </div>
            </button>
          )
        })}
      </div>

      {/* Send a Wish to the Sky Wall */}
      <div className="mt-14 grid grid-cols-1 gap-8 rounded-2xl border border-[#F7D060]/25 bg-[#0F162E]/90 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="font-display text-3xl font-semibold text-[#FAF6EE]">
            Send a Wish to the{' '}
            <span className="italic text-[#F7D060]">Sky</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E8]">
            Write a hope, gratitude note, or New Year intention. Your lantern stays
            illuminated in this browser even when you return.
          </p>

          <form onSubmit={handleWishSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="wish-author"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                Your Name (optional)
              </label>
              <input
                id="wish-author"
                type="text"
                maxLength={36}
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                placeholder="e.g., Maya"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
              />
            </div>

            <div>
              <label
                htmlFor="wish-text"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                Your New Year Wish
              </label>
              <textarea
                id="wish-text"
                rows={3}
                maxLength={160}
                value={wishInput}
                onChange={(e) => {
                  setWishInput(e.target.value)
                  if (formError) setFormError(null)
                }}
                placeholder="May everyone I love find calm mornings and brave joy..."
                aria-invalid={formError !== null}
                aria-describedby={formError ? 'wish-error' : undefined}
                className="mt-1.5 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
              />
              <div className="mt-1 flex items-center justify-between text-xs text-[#CBD5E8]">
                <span>{wishInput.length}/160</span>
              </div>
              {formError && (
                <p id="wish-error" role="alert" className="mt-1.5 text-xs font-medium text-[#F472B6]">
                  {formError}
                </p>
              )}
              {formNotice && (
                <p role="status" className="mt-1.5 text-xs font-medium text-[#F7D060]">
                  {formNotice}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="press-scale inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FF9F45] px-5 py-3 text-sm font-semibold text-[#070B19] hover:bg-[#ffb366]"
            >
              <LanternGlyph className="h-4 w-4" />
              <span>Release Lantern to Sky</span>
            </button>
          </form>
        </div>

        {/* User Lanterns Sky Display (with explicit Empty State per R-27) */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF6EE]/10 pb-3">
            <h4 className="font-display text-2xl font-semibold text-[#FAF6EE]">
              Your Sky Lanterns ({userWishes.length})
            </h4>
            {userWishes.length > 0 && (
              <button
                type="button"
                onClick={handleClearWishes}
                className="press-scale min-h-11 rounded-lg px-3 text-xs font-medium text-[#CBD5E8] hover:bg-[#FAF6EE]/10 hover:text-[#FAF6EE]"
              >
                Clear my sky wishes
              </button>
            )}
          </div>

          {userWishes.length === 0 ? (
            <div className="my-auto flex flex-col items-center justify-center rounded-xl border border-dashed border-[#FAF6EE]/20 bg-[#070B19]/50 px-6 py-12 text-center">
              <LanternGlyph className="h-8 w-8 text-[#F7D060]/70" />
              <p className="mt-3 text-base font-medium text-[#FAF6EE]">
                The sky is waiting for your first lantern.
              </p>
              <p className="mt-1 max-w-sm text-sm text-[#CBD5E8]">
                Write a wish on the left and release it to pin your glowing lantern
                here.
              </p>
            </div>
          ) : (
            <ul className="mt-4 grid max-h-80 grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
              {userWishes.map((wish) => (
                <li
                  key={wish.id}
                  className="rounded-xl border border-[#FF9F45]/40 bg-[#070B19]/85 p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#FF9F45]">
                    <span className="font-semibold">{wish.author}</span>
                    <span className="text-[#CBD5E8]">{wish.createdAt}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF6EE]">
                    {wish.text}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Accessible Wish Keepsake Modal */}
      {selectedEnvelope && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lantern-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B19]/85 px-4 py-6"
          onClick={closeEnvelope}
        >
          <div
            className="modal-reveal relative w-full max-w-lg rounded-2xl border border-[#F7D060]/45 bg-[#0F162E] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7D060]/15 text-[#F7D060]">
                  <WaxSealGlyph className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9F45]">
                    {selectedEnvelope.label}
                  </p>
                  <h3
                    id="lantern-modal-title"
                    className="font-display text-2xl font-semibold text-[#FAF6EE] sm:text-3xl"
                  >
                    {selectedEnvelope.title}
                  </h3>
                </div>
              </div>

              <button
                ref={modalCloseBtnRef}
                type="button"
                onClick={closeEnvelope}
                aria-label="Close wish keepsake"
                className="press-scale inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#FAF6EE]/15 text-[#CBD5E8] hover:border-[#F7D060] hover:text-[#FAF6EE]"
              >
                <CloseCrossGlyph className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[#FAF6EE]/12 bg-[#070B19]">
              <img
                src={assetUrl(selectedEnvelope.mediaPath)}
                alt={selectedEnvelope.mediaAlt}
                width={480}
                height={270}
                className="aspect-video w-full object-cover"
              />
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#FAF6EE]">
              {selectedEnvelope.wish}
            </p>
            <p className="mt-3 border-l-2 border-[#F7D060]/60 pl-3 font-display text-lg italic text-[#F7D060]">
              {selectedEnvelope.quote}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={closeEnvelope}
                className="press-scale min-h-11 rounded-xl bg-[#F7D060] px-5 py-2.5 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
              >
                Keep This Wish
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
