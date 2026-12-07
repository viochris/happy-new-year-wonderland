import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CELEBRATION_MASCOTS } from '../data/greetings'
import { assetUrl } from '../utils/assetUrl'
import { celebrationAudio } from '../audio/celebrationAudio'
import { FluteToastGlyph } from './Icons'

interface CelebrationFriendsProps {
  motionPaused: boolean
  onMascotCelebration: (clientX?: number, clientY?: number) => void
}

export function CelebrationFriends({
  motionPaused,
  onMascotCelebration,
}: CelebrationFriendsProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [toastIndices, setToastIndices] = useState<Record<string, number>>({})
  const [activeMascotId, setActiveMascotId] = useState<string>('bear')

  const { contextSafe } = useGSAP({ scope: sectionRef })

  const handleMascotClick = contextSafe(
    (mascotId: string, cardElement: HTMLButtonElement | null, event: React.MouseEvent) => {
      setActiveMascotId(mascotId)
      setToastIndices((prev) => ({
        ...prev,
        [mascotId]: ((prev[mascotId] ?? -1) + 1) % 4,
      }))

      celebrationAudio.playMascotChime()
      onMascotCelebration(event.clientX, event.clientY)

      if (!motionPaused && cardElement) {
        gsap.fromTo(
          cardElement,
          { y: 0, scale: 1 },
          {
            y: -10,
            scale: 1.03,
            duration: 0.22,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1,
            clearProps: 'transform',
          },
        )
      }
    },
  )

  const activeMascot =
    CELEBRATION_MASCOTS.find((m) => m.id === activeMascotId) ?? CELEBRATION_MASCOTS[0]!
  const activeToastIdx = toastIndices[activeMascot.id] ?? 0
  const activeToast = activeMascot.toasts[activeToastIdx] ?? activeMascot.toasts[0]!

  return (
    <section
      ref={sectionRef}
      id="friends"
      aria-labelledby="friends-heading"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Asymmetric Column: Interactive Mascot Cast */}
        <div className="lg:col-span-7">
          <p className="text-sm font-medium tracking-wide text-[#F7D060]">
            Rooftop Companions
          </p>
          <h2
            id="friends-heading"
            className="font-display mt-2 text-4xl font-semibold text-[#FAF6EE] sm:text-5xl"
          >
            Tap a Companion for a{' '}
            <span className="italic text-[#F7D060]">Midnight Toast</span>
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#CBD5E8]">
            Barnaby Bear, Tickton Watch, and The Midnight Toast each carry rotating New
            Year blessings and celebratory chimes.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CELEBRATION_MASCOTS.map((mascot) => {
              const isSelected = mascot.id === activeMascot.id
              return (
                <button
                  key={mascot.id}
                  type="button"
                  onClick={(e) => handleMascotClick(mascot.id, e.currentTarget, e)}
                  aria-pressed={isSelected}
                  className={`press-scale hover-lift group flex flex-col items-center rounded-2xl border p-4 text-center ${
                    isSelected
                      ? 'border-[#F7D060] bg-[#0F162E]'
                      : 'border-[#FAF6EE]/12 bg-[#0F162E]/70 hover:border-[#F7D060]/55'
                  }`}
                >
                  <img
                    src={assetUrl(mascot.imagePath)}
                    alt={mascot.alt}
                    width={360}
                    height={360}
                    loading="lazy"
                    className="h-36 w-36 rounded-xl object-cover"
                  />
                  <span className="font-display mt-3 text-xl font-semibold text-[#FAF6EE]">
                    {mascot.name}
                  </span>
                  <span className="mt-0.5 text-xs text-[#CBD5E8]">{mascot.role}</span>
                </button>
              )
            })}
          </div>

          {/* Speech Bubble Reply */}
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-start gap-3.5 rounded-2xl border border-[#FF9F45]/35 bg-[#0F162E]/90 p-5"
          >
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7D060]/15 text-[#F7D060]">
              <FluteToastGlyph className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9F45]">
                {activeMascot.name} says
              </p>
              <p className="mt-1 text-base leading-relaxed text-[#FAF6EE]">
                &ldquo;{activeToast}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Right Editorial Column: Real Animated Fireworks Keepsake Showcase */}
        <div className="lg:col-span-5 lg:pt-8">
          <div className="rounded-2xl border border-[#FAF6EE]/15 bg-[#0F162E] p-5 sm:p-6">
            <h3 className="font-display text-2xl font-semibold text-[#FAF6EE]">
              Scenes from the{' '}
              <span className="italic text-[#FF9F45]">Night Sky</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E8]">
              Looping festive firework reels bundled for tonight&apos;s celebration.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <figure className="overflow-hidden rounded-xl border border-[#FAF6EE]/10 bg-[#070B19]">
                <img
                  src={assetUrl('media/fireworks-loop.gif')}
                  alt="Colorful celebratory fireworks blooming across the midnight sky"
                  width={480}
                  height={270}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="px-3.5 py-2.5 text-xs text-[#CBD5E8]">
                  Celebratory midnight bursts in gold, rose, and amber
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-xl border border-[#FAF6EE]/10 bg-[#070B19]">
                <img
                  src={assetUrl('media/sparkler-loop.gif')}
                  alt="Golden multi-burst New Year fireworks illuminating the night"
                  width={480}
                  height={270}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="px-3.5 py-2.5 text-xs text-[#CBD5E8]">
                  Warm golden shower cascading over midnight rooftops
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
