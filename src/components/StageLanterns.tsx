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
import { CardFiligree } from './GalaDecorations'
import { CloseCrossGlyph, LanternGlyph, WaxSealGlyph } from './Icons'

interface StageLanternsProps {
  motionPaused: boolean
  onLanternBurst: () => void
}

export function StageLanterns({
  motionPaused,
  onLanternBurst,
}: StageLanternsProps) {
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

  useGSAP(
    () => {
      if (motionPaused) return
      const lanterns = gsap.utils.toArray<HTMLElement>('.sky-lantern-card')
      lanterns.forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -6 : 6,
          duration: 2.8 + (idx % 3) * 0.5,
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
      aria-labelledby="lanterns-heading"
      className="stage-enter mx-auto w-full max-w-[1040px] px-4 pb-10 pt-5 sm:px-6"
    >
      {/* Multi-Font Stage Header */}
      <div className="text-center">
        <p className="font-hand text-2xl font-semibold text-[#FF9F45]">
          Lantern Terrace · Glowing Blessings
        </p>
        <h1
          id="lanterns-heading"
          className="font-editorial mt-1 text-4xl font-bold leading-tight text-[#FAF6EE] sm:text-5xl"
        >
          Unseal a Lantern,{' '}
          <span className="font-calligraphy block whitespace-nowrap text-5xl font-normal text-[#F7D060] sm:text-6xl lg:inline">
            Release a Wish
          </span>
        </h1>
      </div>

      {/* 2-Column Terrace Diorama */}
      <div className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left: Real Yi Peng Sky Lantern Sanctuary + 6 Interactive Paper Lanterns */}
        <div className="relative overflow-hidden rounded-2xl border border-[#FF9F45]/40 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md lg:col-span-7">
          <CardFiligree />

          {/* Framed Real Festival Banner */}
          <figure className="relative overflow-hidden rounded-xl border border-[#F7D060]/30 bg-[#070B19]">
            <img
              src={assetUrl('media/ny-sky-lanterns.jpg')}
              alt="Glowing paper sky lanterns rising together into a twilight festival sky"
              width={1280}
              height={720}
              className="aspect-[16/7] w-full object-cover"
            />
            <figcaption className="flex items-center justify-between gap-2 bg-[#070B19]/92 px-3.5 py-2 text-xs text-[#CBD5E8]">
              <span>Yi Peng Sky Lantern Inspiration</span>
              <span className="font-hand text-base text-[#F7D060]">
                {openedIds.length} / {SKY_ENVELOPE_WISHES.length} unsealed
              </span>
            </figcaption>
          </figure>

          {/* 6 Clickable Hanging Lantern Cards */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SKY_ENVELOPE_WISHES.map((item) => {
              const isOpened = openedIds.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => openEnvelope(item, e.currentTarget)}
                  className={`sky-lantern-card press-scale hover-lift flex min-h-28 flex-col justify-between rounded-xl border p-4 text-left ${
                    isOpened
                      ? 'border-[#F7D060]/70 bg-[#070B19]/90'
                      : 'border-[#FF9F45]/35 bg-[#070B19]/75 hover:border-[#F7D060]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="lantern-shimmer flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF9F45]/18 text-[#FF9F45]">
                      <LanternGlyph className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F7D060]">
                      {isOpened ? 'Unsealed' : 'Tap Lantern'}
                    </span>
                  </div>
                  <div className="mt-2.5">
                    <p className="font-hand text-base text-[#FF9F45]">{item.label}</p>
                    <h2 className="font-display text-xl font-semibold text-[#FAF6EE]">
                      {item.title}
                    </h2>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Send Your Own Sky Lantern + Persisted Sky Wall */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md sm:p-6 lg:col-span-5">
          <CardFiligree />

          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#FAF6EE]">
              Send a Wish to the{' '}
              <span className="font-calligraphy text-3xl font-normal text-[#F7D060]">
                Night Sky
              </span>
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E8]">
              Write a personal hope or New Year intention. Your lantern stays saved
              in this browser.
            </p>

            <form onSubmit={handleWishSubmit} noValidate className="mt-4 space-y-3.5">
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
                  className="mt-1 min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 text-sm text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="wish-text"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
                  >
                    Your New Year Wish
                  </label>
                  <span className="text-xs text-[#CBD5E8]">{wishInput.length}/160</span>
                </div>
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
                  className="mt-1 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#CBD5E8]/50 focus:border-[#F7D060]"
                />
                {formError && (
                  <p id="wish-error" role="alert" className="mt-1 text-xs font-medium text-[#F472B6]">
                    {formError}
                  </p>
                )}
                {formNotice && (
                  <p role="status" className="mt-1 text-xs font-medium text-[#F7D060]">
                    {formNotice}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="press-scale inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FF9F45] px-4 text-sm font-semibold text-[#070B19] hover:bg-[#ffb366]"
              >
                <LanternGlyph className="h-4 w-4" />
                <span>Release Lantern to Sky</span>
              </button>
            </form>
          </div>

          <div className="mt-6 border-t border-[#FAF6EE]/12 pt-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#FAF6EE]">
                Your Sky Lanterns ({userWishes.length})
              </h3>
              {userWishes.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearWishes}
                  className="press-scale min-h-10 rounded-lg px-2.5 text-xs font-medium text-[#CBD5E8] hover:bg-[#FAF6EE]/10 hover:text-[#FAF6EE]"
                >
                  Clear my sky wishes
                </button>
              )}
            </div>

            {userWishes.length === 0 ? (
              <div className="mt-3 rounded-xl border border-dashed border-[#FAF6EE]/20 bg-[#070B19]/55 px-4 py-6 text-center">
                <p className="text-sm font-medium text-[#FAF6EE]">
                  The sky is waiting for your first lantern.
                </p>
                <p className="mt-1 text-xs text-[#CBD5E8]">
                  Release a wish above to pin your glowing lantern here.
                </p>
              </div>
            ) : (
              <ul className="mt-3 max-h-52 space-y-2.5 overflow-y-auto pr-1">
                {userWishes.map((wish) => (
                  <li
                    key={wish.id}
                    className="rounded-xl border border-[#FF9F45]/35 bg-[#070B19]/85 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#FF9F45]">
                      <span className="font-semibold">{wish.author}</span>
                      <span className="text-[#CBD5E8]">{wish.createdAt}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF6EE]">
                      {wish.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Accessible Wish Keepsake Modal */}
      {selectedEnvelope && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lantern-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B19]/86 px-4 py-6 backdrop-blur-sm"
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
                  <p className="font-hand text-lg font-semibold text-[#FF9F45]">
                    {selectedEnvelope.label}
                  </p>
                  <h3
                    id="lantern-modal-title"
                    className="font-editorial text-2xl font-bold text-[#FAF6EE]"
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
            <p className="font-display mt-3 border-l-2 border-[#F7D060]/60 pl-3 text-lg italic text-[#F7D060]">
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
