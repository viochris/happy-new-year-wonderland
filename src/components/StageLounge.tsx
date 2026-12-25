import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CELEBRATION_MASCOTS, LOUNGE_SCENES } from '../data/greetings'
import { assetUrl } from '../utils/assetUrl'
import { celebrationAudio } from '../audio/celebrationAudio'
import { CardFiligree } from './GalaDecorations'
import { FluteToastGlyph, SparklerGlyph } from './Icons'

interface StageLoungeProps {
  motionPaused: boolean
  onMascotCelebration: (clientX?: number, clientY?: number) => void
  onTriggerSalvo: () => void
}

export function StageLounge({
  motionPaused,
  onMascotCelebration,
  onTriggerSalvo,
}: StageLoungeProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [sceneIdx, setSceneIdx] = useState(0)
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

  const activeScene = LOUNGE_SCENES[sceneIdx] ?? LOUNGE_SCENES[0]!
  const activeMascot =
    CELEBRATION_MASCOTS.find((m) => m.id === activeMascotId) ?? CELEBRATION_MASCOTS[0]!
  const activeToastIdx = toastIndices[activeMascot.id] ?? 0
  const activeToast = activeMascot.toasts[activeToastIdx] ?? activeMascot.toasts[0]!

  return (
    <section
      ref={sectionRef}
      aria-labelledby="lounge-heading"
      className="stage-enter mx-auto w-full max-w-[1040px] px-4 pb-10 pt-5 sm:px-6"
    >
      {/* Multi-Font Stage Header */}
      <div className="text-center">
        <p className="font-hand text-2xl font-semibold text-[#F472B6]">
          Champagne Lounge · Celebrations &amp; Companions
        </p>
        <h1
          id="lounge-heading"
          className="font-editorial mt-1 text-4xl font-bold leading-tight text-[#FAF6EE] sm:text-5xl"
        >
          Midnight Cinema &amp;{' '}
          <span className="font-calligraphy block whitespace-nowrap text-5xl font-normal text-[#F7D060] sm:text-6xl lg:inline">
            Festive Toasts
          </span>
        </h1>
      </div>

      {/* Balanced 2-Column Parlour */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Midnight Fireworks Cinema Frame */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md lg:col-span-6">
          <CardFiligree />

          <div>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#FAF6EE]">
                {activeScene.title}
              </h2>
              <div
                className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2"
                role="tablist"
                aria-label="Cinema scenes"
              >
                {LOUNGE_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === sceneIdx}
                    onClick={() => {
                      setSceneIdx(idx)
                      celebrationAudio.playLightChime(idx + 3)
                    }}
                    className={`press-scale flex min-h-10 items-center justify-center rounded-lg px-2 py-1.5 text-center text-[11px] font-semibold leading-tight sm:px-2.5 sm:text-xs ${
                      idx === sceneIdx
                        ? 'bg-[#F7D060] text-[#070B19]'
                        : 'border border-[#FAF6EE]/15 bg-[#070B19]/75 text-[#CBD5E8] hover:border-[#F7D060]/55'
                    }`}
                  >
                    {scene.title}
                  </button>
                ))}
              </div>
            </div>

            <figure className="mt-4 overflow-hidden rounded-xl border border-[#FAF6EE]/15 bg-[#070B19]">
              {activeScene.videoPath ? (
                <video
                  key={activeScene.id}
                  src={assetUrl(activeScene.videoPath)}
                  poster={assetUrl(activeScene.posterPath ?? activeScene.imagePath)}
                  autoPlay={!motionPaused}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={activeScene.alt}
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <img
                  src={assetUrl(activeScene.imagePath)}
                  alt={activeScene.alt}
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover"
                />
              )}
              <figcaption className="px-4 py-2.5 text-xs text-[#CBD5E8]">
                {activeScene.subtitle}
              </figcaption>
            </figure>
          </div>

          <button
            type="button"
            onClick={() => {
              celebrationAudio.playFireworkBurst()
              onTriggerSalvo()
            }}
            className="press-scale mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#FF9F45]/60 bg-[#FF9F45]/18 px-4 text-sm font-semibold text-[#FF9F45] hover:bg-[#FF9F45] hover:text-[#070B19]"
          >
            <SparklerGlyph className="h-4 w-4" />
            <span>Burst Fireworks &amp; Confetti</span>
          </button>
        </div>

        {/* Right: Celebration Companions Brass Shelf */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-[#F7D060]/35 bg-[#0B1024]/82 p-5 shadow-2xl backdrop-blur-md lg:col-span-6">
          <CardFiligree />

          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#FAF6EE]">
              Rooftop Companions
            </h2>
            <p className="mt-1 text-sm text-[#CBD5E8]">
              Click Barnaby Bear, Tickton Watch, or The Midnight Toast for rotating
              New Year blessings.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {CELEBRATION_MASCOTS.map((mascot) => {
                const isSelected = mascot.id === activeMascot.id
                return (
                  <button
                    key={mascot.id}
                    type="button"
                    onClick={(e) => handleMascotClick(mascot.id, e.currentTarget, e)}
                    aria-pressed={isSelected}
                    className={`press-scale hover-lift flex min-w-0 flex-col items-center rounded-xl border p-2 text-center sm:p-3 ${
                      isSelected
                        ? 'border-[#F7D060] bg-[#070B19]'
                        : 'border-[#FAF6EE]/14 bg-[#070B19]/70 hover:border-[#F7D060]/55'
                    }`}
                  >
                    <img
                      src={assetUrl(mascot.imagePath)}
                      alt={mascot.alt}
                      width={360}
                      height={360}
                      className="aspect-square w-full max-w-[96px] rounded-xl object-cover sm:max-w-[108px]"
                    />
                    <span className="font-display mt-2 text-[13px] font-semibold leading-tight text-[#FAF6EE] sm:text-lg">
                      {mascot.name}
                    </span>
                    <span className="mt-0.5 hidden text-[11px] text-[#CBD5E8] sm:block">
                      {mascot.role}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Gilded Speech Bubble */}
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-start gap-3 rounded-xl border border-[#FF9F45]/40 bg-[#070B19]/85 p-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7D060]/18 text-[#F7D060]">
              <FluteToastGlyph className="h-5 w-5" />
            </span>
            <div>
              <p className="font-hand text-lg font-semibold text-[#FF9F45]">
                {activeMascot.name} says:
              </p>
              <p className="font-display text-lg italic leading-snug text-[#FAF6EE]">
                &ldquo;{activeToast}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
