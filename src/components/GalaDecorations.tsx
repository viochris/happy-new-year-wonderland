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
      {/* Top Interactive Chimeable Bistro String Lights & Art-Deco Fan Arches */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-14 overflow-hidden">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          {/* Corner Art-Deco Fan Sunbursts */}
          <g stroke="#F7D060" strokeOpacity="0.35" strokeWidth="1.2" fill="none">
            <path d="M0 0 L84 30 M0 0 L62 46 M0 0 L32 54" />
            <circle cx="0" cy="0" r="34" />
            <path d="M1440 0 L1356 30 M1440 0 L1378 46 M1440 0 L1408 54" />
            <circle cx="1440" cy="0" r="34" />
          </g>
          {/* Festooned Bistro Cable */}
          <path
            d="M0 10 Q180 34 360 12 T720 12 T1080 12 T1440 10"
            fill="none"
            stroke="#F7D060"
            strokeOpacity="0.4"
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
                      ? `0 0 18px 6px ${color}`
                      : `0 0 8px 1px ${color}80`,
                    transform: isLit ? 'scale(1.35)' : undefined,
                  }}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Outer Left Gutter Hanging Ornaments (Strictly outside 1040px safe center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-5 top-16 z-10 hidden h-[72vh] w-28 flex-col justify-between xl:flex"
      >
        <div className="ornament-sway flex flex-col items-center">
          <div className="h-20 w-px bg-gradient-to-b from-[#F7D060]/60 to-[#F7D060]" />
          {/* Crescent Moon & Star Pendant */}
          <svg viewBox="0 0 64 80" className="h-20 w-16 text-[#F7D060]">
            <path
              d="M36 10a20 20 0 1 0 16 32 16 16 0 0 1-16-32z"
              fill="#F7D060"
              fillOpacity="0.88"
            />
            <polygon
              points="46,16 48.5,22 55,22.5 50,26.8 51.6,33 46,29.5 40.4,33 42,26.8 37,22.5 43.5,22"
              fill="#FAF6EE"
            />
            <line x1="32" y1="54" x2="32" y2="74" stroke="#FF9F45" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="ornament-sway flex flex-col items-center" style={{ animationDelay: '1.2s' }}>
          <div className="h-14 w-px bg-gradient-to-b from-[#FF9F45]/50 to-[#FF9F45]" />
          {/* Hanging Gold Paper Lantern */}
          <svg viewBox="0 0 64 84" className="h-22 w-16">
            <rect x="24" y="6" width="16" height="5" rx="2" fill="#F7D060" />
            <ellipse cx="32" cy="34" rx="20" ry="24" fill="#FF9F45" fillOpacity="0.82" stroke="#F7D060" strokeWidth="1.5" />
            <ellipse cx="32" cy="34" rx="10" ry="24" fill="none" stroke="#FAF6EE" strokeOpacity="0.45" strokeWidth="1" />
            <rect x="25" y="57" width="14" height="4" rx="1.5" fill="#F7D060" />
            <line x1="32" y1="61" x2="32" y2="78" stroke="#F472B6" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Outer Right Gutter Hanging Ornaments (Strictly outside 1040px safe center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-16 z-10 hidden h-[72vh] w-28 flex-col justify-between xl:flex"
      >
        <div className="ornament-sway flex flex-col items-center" style={{ animationDelay: '0.6s' }}>
          <div className="h-16 w-px bg-gradient-to-b from-[#F472B6]/60 to-[#F7D060]" />
          {/* Art-Deco Midnight Starburst Medallion */}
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
          <div className="h-16 w-px bg-gradient-to-b from-[#F7D060]/50 to-[#F472B6]" />
          {/* Champagne Ribbon & Star Tassel */}
          <svg viewBox="0 0 64 80" className="h-20 w-16">
            <circle cx="32" cy="28" r="18" fill="#F472B6" fillOpacity="0.28" stroke="#F472B6" strokeWidth="1.6" />
            <circle cx="32" cy="28" r="9" fill="#F7D060" />
            <path d="M24 44 L18 72 M32 46 L32 76 M40 44 L46 72" stroke="#F7D060" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Bottom Skyline Panorama Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-20 opacity-75"
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="h-full w-full text-[#0B1022]"
        >
          <path
            d="M0 80V52h56V32h40v20h48V20h62v32h34V38h52v14h72V24h48v28h54V14h72v38h58V34h46v18h84V22h56v30h66V36h48v16h74V18h60v34h54V28h52v24h76V26h62v26h78V34h66v46H0z"
            fill="currentColor"
          />
          {[72, 168, 184, 386, 488, 510, 742, 922, 944, 1144, 1308].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={i % 2 === 0 ? 40 : 48}
              width="7"
              height="9"
              rx="1.5"
              fill={i % 3 === 0 ? '#FF9F45' : '#F7D060'}
              opacity="0.65"
            />
          ))}
        </svg>
      </div>
    </>
  )
}
