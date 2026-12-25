import { useState } from 'react'
import { celebrationAudio } from '../audio/celebrationAudio'

interface GalaDecorationsProps {
  onBulbChime: (index: number) => void
}

const BULB_PALETTE = [
  '#F7D060',
  '#FF9F45',
  '#F472B6',
  '#FAF6EE',
  '#F7D060',
  '#FF9F45',
  '#F472B6',
  '#F7D060',
  '#FAF6EE',
  '#FF9F45',
  '#F472B6',
  '#F7D060',
]

interface LitBuilding {
  x: number
  y: number
  w: number
  h: number
  cols: number
  rows: number
  tone: 'far' | 'mid' | 'near'
  spire?: boolean
  dome?: boolean
}

const SKYLINE_BUILDINGS: readonly LitBuilding[] = [
  // Far depth towers
  { x: 18, y: 120, w: 68, h: 170, cols: 3, rows: 9, tone: 'far' },
  { x: 120, y: 86, w: 82, h: 204, cols: 4, rows: 11, tone: 'far', spire: true },
  { x: 256, y: 112, w: 72, h: 178, cols: 3, rows: 9, tone: 'far' },
  { x: 400, y: 74, w: 94, h: 216, cols: 4, rows: 12, tone: 'far', spire: true },
  { x: 562, y: 98, w: 78, h: 192, cols: 3, rows: 10, tone: 'far', dome: true },
  { x: 742, y: 66, w: 96, h: 224, cols: 5, rows: 12, tone: 'far', spire: true },
  { x: 910, y: 108, w: 84, h: 182, cols: 4, rows: 9, tone: 'far' },
  { x: 1070, y: 82, w: 88, h: 208, cols: 4, rows: 11, tone: 'far', spire: true },
  { x: 1218, y: 116, w: 76, h: 174, cols: 3, rows: 9, tone: 'far', dome: true },
  { x: 1344, y: 92, w: 86, h: 198, cols: 4, rows: 10, tone: 'far', spire: true },

  // Mid depth skyline
  { x: 0, y: 158, w: 58, h: 132, cols: 3, rows: 7, tone: 'mid' },
  { x: 76, y: 142, w: 64, h: 148, cols: 3, rows: 8, tone: 'mid' },
  { x: 192, y: 136, w: 76, h: 154, cols: 4, rows: 8, tone: 'mid', dome: true },
  { x: 322, y: 148, w: 84, h: 142, cols: 4, rows: 7, tone: 'mid' },
  { x: 486, y: 130, w: 82, h: 160, cols: 4, rows: 8, tone: 'mid', spire: true },
  { x: 644, y: 144, w: 96, h: 146, cols: 4, rows: 7, tone: 'mid' },
  { x: 834, y: 134, w: 82, h: 156, cols: 4, rows: 8, tone: 'mid', dome: true },
  { x: 994, y: 146, w: 82, h: 144, cols: 4, rows: 7, tone: 'mid' },
  { x: 1146, y: 138, w: 84, h: 152, cols: 4, rows: 8, tone: 'mid' },
  { x: 1292, y: 150, w: 74, h: 140, cols: 3, rows: 7, tone: 'mid' },

  // Foreground waterfront apartments
  { x: 42, y: 188, w: 66, h: 102, cols: 3, rows: 5, tone: 'near' },
  { x: 152, y: 176, w: 74, h: 114, cols: 4, rows: 5, tone: 'near' },
  { x: 282, y: 184, w: 68, h: 106, cols: 3, rows: 5, tone: 'near' },
  { x: 448, y: 180, w: 76, h: 110, cols: 4, rows: 5, tone: 'near' },
  { x: 604, y: 192, w: 70, h: 98, cols: 3, rows: 4, tone: 'near' },
  { x: 782, y: 182, w: 74, h: 108, cols: 4, rows: 5, tone: 'near' },
  { x: 954, y: 188, w: 72, h: 102, cols: 3, rows: 5, tone: 'near' },
  { x: 1112, y: 178, w: 78, h: 112, cols: 4, rows: 5, tone: 'near' },
  { x: 1252, y: 186, w: 76, h: 104, cols: 4, rows: 5, tone: 'near' },
  { x: 1378, y: 182, w: 62, h: 108, cols: 3, rows: 5, tone: 'near' },
]

const WINDOW_COLORS = ['#F7D060', '#FF9F45', '#FAF6EE', '#F472B6']

export function CardFiligree() {
  return (
    <>
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-6 w-6 text-[#F7D060]/55"
      >
        <path
          d="M2 24V6a4 4 0 0 1 4-4h18M2 12h8V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 h-6 w-6 rotate-90 text-[#F7D060]/55"
      >
        <path
          d="M2 24V6a4 4 0 0 1 4-4h18M2 12h8V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-6 w-6 -rotate-90 text-[#F7D060]/55"
      >
        <path
          d="M2 24V6a4 4 0 0 1 4-4h18M2 12h8V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-6 w-6 rotate-180 text-[#F7D060]/55"
      >
        <path
          d="M2 24V6a4 4 0 0 1 4-4h18M2 12h8V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </>
  )
}

export function GalaDecorations({ onBulbChime }: GalaDecorationsProps) {
  const [litBulb, setLitBulb] = useState<number | null>(null)

  const handleChimeBulb = (idx: number) => {
    setLitBulb(idx)
    celebrationAudio.playLightChime(idx)
    onBulbChime(idx)
    window.setTimeout(() => {
      setLitBulb((curr) => (curr === idx ? null : curr))
    }, 550)
  }

  return (
    <>
      {/* Upper Sky Crescent Moon & Sweeping Gala Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Glowing Crescent Moon */}
        <div className="absolute left-8 top-16 hidden opacity-85 sm:block">
          <svg viewBox="0 0 96 96" className="h-20 w-20">
            <defs>
              <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F7D060" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F7D060" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="48" cy="48" r="46" fill="url(#moonHalo)" />
            <path
              d="M54 22a24 24 0 1 0 18 40 20 20 0 0 1-18-40z"
              fill="#FAF6EE"
            />
          </svg>
        </div>

        {/* Sweeping Golden & Rose Gala Spotlight Beams from City Horizon */}
        <div className="spotlight-left absolute bottom-28 left-[18%] h-[68vh] w-28 bg-gradient-to-t from-[#F7D060]/18 via-[#F7D060]/6 to-transparent blur-xl" />
        <div className="spotlight-right absolute bottom-28 right-[20%] h-[65vh] w-28 bg-gradient-to-t from-[#F472B6]/16 via-[#FF9F45]/6 to-transparent blur-xl" />
      </div>

      {/* Top Interactive Chimeable Bistro String Lights & Art-Deco Fan Arches */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-14 overflow-hidden">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <g stroke="#F7D060" strokeOpacity="0.4" strokeWidth="1.2" fill="none">
            <path d="M0 0 L84 30 M0 0 L62 46 M0 0 L32 54" />
            <circle cx="0" cy="0" r="34" />
            <path d="M1440 0 L1356 30 M1440 0 L1378 46 M1440 0 L1408 54" />
            <circle cx="1440" cy="0" r="34" />
          </g>
          <path
            d="M0 10 Q180 34 360 12 T720 12 T1080 12 T1440 10"
            fill="none"
            stroke="#F7D060"
            strokeOpacity="0.45"
            strokeWidth="1.8"
          />
        </svg>

        <div className="pointer-events-auto mx-auto -mt-13 flex h-12 max-w-6xl items-start justify-between px-4 sm:px-10">
          {BULB_PALETTE.map((color, idx) => {
            const isLit = litBulb === idx
            const offsetTop = idx % 2 === 0 ? 'mt-2.5' : 'mt-4'
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleChimeBulb(idx)}
                aria-label={`Chime celebration light ${idx + 1}`}
                className={`press-scale group relative flex h-11 w-8 items-start justify-center focus-visible:rounded-full ${offsetTop}`}
              >
                <span
                  className="block h-3.5 w-3.5 rounded-full transition-transform duration-200 group-hover:scale-125"
                  style={{
                    backgroundColor: color,
                    boxShadow: isLit
                      ? `0 0 20px 7px ${color}`
                      : `0 0 9px 1px ${color}90`,
                    transform: isLit ? 'scale(1.38)' : undefined,
                  }}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Outer Left Gutter Hanging Ornaments (Only when side margin comfortably clears 1040px stage) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-5 top-16 z-10 hidden h-[68vh] w-28 flex-col justify-between min-[1360px]:flex"
      >
        <div className="ornament-sway flex flex-col items-center">
          <div className="h-16 w-px bg-gradient-to-b from-[#F7D060]/60 to-[#F7D060]" />
          <svg viewBox="0 0 64 80" className="h-20 w-16 text-[#F7D060]">
            <path
              d="M36 10a20 20 0 1 0 16 32 16 16 0 0 1-16-32z"
              fill="#F7D060"
              fillOpacity="0.9"
            />
            <polygon
              points="46,16 48.5,22 55,22.5 50,26.8 51.6,33 46,29.5 40.4,33 42,26.8 37,22.5 43.5,22"
              fill="#FAF6EE"
            />
            <line x1="32" y1="54" x2="32" y2="74" stroke="#FF9F45" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="ornament-sway flex flex-col items-center" style={{ animationDelay: '1.2s' }}>
          <div className="h-12 w-px bg-gradient-to-b from-[#FF9F45]/50 to-[#FF9F45]" />
          <svg viewBox="0 0 64 84" className="h-22 w-16">
            <rect x="24" y="6" width="16" height="5" rx="2" fill="#F7D060" />
            <ellipse cx="32" cy="34" rx="20" ry="24" fill="#FF9F45" fillOpacity="0.85" stroke="#F7D060" strokeWidth="1.5" />
            <ellipse cx="32" cy="34" rx="10" ry="24" fill="none" stroke="#FAF6EE" strokeOpacity="0.45" strokeWidth="1" />
            <rect x="25" y="57" width="14" height="4" rx="1.5" fill="#F7D060" />
            <line x1="32" y1="61" x2="32" y2="78" stroke="#F472B6" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Outer Right Gutter Hanging Ornaments (Only when side margin comfortably clears 1040px stage) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-16 z-10 hidden h-[68vh] w-28 flex-col justify-between min-[1360px]:flex"
      >
        <div className="ornament-sway flex flex-col items-center" style={{ animationDelay: '0.6s' }}>
          <div className="h-16 w-px bg-gradient-to-b from-[#F472B6]/60 to-[#F7D060]" />
          <svg viewBox="0 0 64 76" className="h-20 w-16">
            <circle cx="32" cy="34" r="22" fill="#0F162E" stroke="#F7D060" strokeWidth="2" />
            <circle cx="32" cy="34" r="15" fill="none" stroke="#F472B6" strokeWidth="1.2" strokeDasharray="3 3" />
            <polygon
              points="32,16 35.5,29 48,34 35.5,39 32,52 28.5,39 16,34 28.5,29"
              fill="#F7D060"
            />
            <line x1="32" y1="56" x2="32" y2="72" stroke="#F7D060" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="ornament-sway flex flex-col items-center" style={{ animationDelay: '1.8s' }}>
          <div className="h-14 w-px bg-gradient-to-b from-[#F7D060]/50 to-[#F472B6]" />
          <svg viewBox="0 0 64 80" className="h-20 w-16">
            <circle cx="32" cy="28" r="18" fill="#F472B6" fillOpacity="0.3" stroke="#F472B6" strokeWidth="1.6" />
            <circle cx="32" cy="28" r="9" fill="#F7D060" />
            <path d="M24 44 L18 72 M32 46 L32 76 M40 44 L46 72" stroke="#F7D060" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Rich Multi-Depth Illuminated Metropolis Skyline Panorama */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[1] h-[clamp(140px,34vh,340px)] overflow-hidden"
      >
        {/* Warm Horizon City Glow */}
        <div className="absolute inset-x-0 bottom-12 h-40 bg-gradient-to-t from-[#FF9F45]/20 via-[#F472B6]/10 to-transparent" />

        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          {/* Rotating Illuminated Ferris Wheel behind East Skyline */}
          <g transform="translate(1190 148)">
            <line x1="0" y1="0" x2="-34" y2="142" stroke="#1B2347" strokeWidth="5" />
            <line x1="0" y1="0" x2="34" y2="142" stroke="#1B2347" strokeWidth="5" />
            <g className="ferris-spin">
              <circle cx="0" cy="0" r="64" fill="none" stroke="#F7D060" strokeOpacity="0.48" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="46" fill="none" stroke="#FF9F45" strokeOpacity="0.32" strokeWidth="1.4" />
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * Math.PI * 2) / 12
                const gx = Math.cos(angle) * 64
                const gy = Math.sin(angle) * 64
                return (
                  <g key={i}>
                    <line x1="0" y1="0" x2={gx} y2={gy} stroke="#F7D060" strokeOpacity="0.28" strokeWidth="1.2" />
                    <circle
                      cx={gx}
                      cy={gy}
                      r="4.2"
                      fill={i % 2 === 0 ? '#F7D060' : '#F472B6'}
                    />
                  </g>
                )
              })}
            </g>
            <circle cx="0" cy="0" r="6" fill="#F7D060" />
          </g>

          {/* Glowing Waterfront Suspension Bridge */}
          <g opacity="0.88">
            <rect x="650" y="136" width="10" height="156" fill="#182144" />
            <rect x="896" y="136" width="10" height="156" fill="#182144" />
            <path
              d="M520 228 Q655 170 778 214 Q900 170 1030 228"
              fill="none"
              stroke="#F7D060"
              strokeOpacity="0.5"
              strokeWidth="2"
            />
            <line x1="500" y1="230" x2="1050" y2="230" stroke="#1A244A" strokeWidth="6" />
            {[560, 595, 630, 690, 728, 765, 802, 840, 875, 935, 972, 1008].map((lx, i) => (
              <circle
                key={lx}
                cx={lx}
                cy={226}
                r="2.4"
                fill={i % 2 === 0 ? '#F7D060' : '#FF9F45'}
              />
            ))}
          </g>

          {/* Three Layered Buildings with Lit & Twinkling Windows */}
          {SKYLINE_BUILDINGS.map((b, bIdx) => {
            const fillColor =
              b.tone === 'far'
                ? '#131A38'
                : b.tone === 'mid'
                  ? '#0D132B'
                  : '#080D1F'
            const strokeColor =
              b.tone === 'far'
                ? '#2A3563'
                : b.tone === 'mid'
                  ? '#202A52'
                  : '#F7D06035'

            const padX = 9
            const padY = 14
            const cellW = (b.w - padX * 2) / b.cols
            const cellH = Math.min(18, (b.h - padY * 2) / b.rows)

            return (
              <g key={`${b.x}-${b.y}`}>
                {b.spire && (
                  <>
                    <line
                      x1={b.x + b.w / 2}
                      y1={b.y - 28}
                      x2={b.x + b.w / 2}
                      y2={b.y}
                      stroke="#F7D060"
                      strokeOpacity="0.6"
                      strokeWidth="2"
                    />
                    <circle
                      cx={b.x + b.w / 2}
                      cy={b.y - 29}
                      r="2.8"
                      fill={bIdx % 2 === 0 ? '#F472B6' : '#F7D060'}
                    />
                  </>
                )}
                {b.dome && (
                  <path
                    d={`M${b.x + 12} ${b.y} Q${b.x + b.w / 2} ${b.y - 22} ${b.x + b.w - 12} ${b.y} Z`}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth="1"
                  />
                )}
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="1"
                />

                {/* Illuminated Windows */}
                {Array.from({ length: b.rows }).map((_, r) =>
                  Array.from({ length: b.cols }).map((__, c) => {
                    const seed = (bIdx * 17 + r * 7 + c * 13) % 11
                    if (seed < 3) return null
                    const winColor = WINDOW_COLORS[(bIdx + r + c) % WINDOW_COLORS.length]
                    const twinkle = seed === 9
                    return (
                      <rect
                        key={`${r}-${c}`}
                        x={b.x + padX + c * cellW + 2}
                        y={b.y + padY + r * cellH}
                        width={Math.max(4, cellW - 5)}
                        height={Math.max(6, cellH - 6)}
                        rx="1"
                        fill={winColor}
                        opacity={b.tone === 'far' ? 0.45 : b.tone === 'mid' ? 0.65 : 0.85}
                        className={twinkle ? 'window-twinkle' : undefined}
                        style={twinkle ? { animationDelay: `${(c + r) * 0.4}s` } : undefined}
                      />
                    )
                  }),
                )}
              </g>
            )
          })}

          {/* Waterfront Harbor Strip & Rippling Reflections */}
          <rect x="0" y="290" width="1440" height="30" fill="#050814" />
          {[56, 140, 210, 310, 440, 520, 620, 740, 860, 975, 1090, 1190, 1290, 1390].map(
            (rx, i) => (
              <rect
                key={rx}
                x={rx}
                y={294 + (i % 3) * 4}
                width={26 + (i % 3) * 14}
                height="2.5"
                rx="1.5"
                fill={i % 2 === 0 ? '#F7D060' : i % 3 === 0 ? '#F472B6' : '#FF9F45'}
                opacity="0.45"
              />
            ),
          )}
        </svg>
      </div>
    </>
  )
}
