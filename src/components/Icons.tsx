import type { SVGProps } from 'react'
import type { WaxSealId } from '../utils/cardParams'

type IconProps = SVGProps<SVGSVGElement>

export function LanternGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2v3" />
      <path d="M8 5h8" />
      <path d="M7 8c0-1.7 2.2-3 5-3s5 1.3 5 3v6c0 2.5-2.2 4.5-5 4.5S7 16.5 7 14V8z" />
      <path d="M9.5 18.5h5" />
      <path d="M12 10v3" />
    </svg>
  )
}

export function WaxSealGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="7" />
      <path d="M12 3.5c1.2 0 1.8.9 2.9 1.2 1.1.3 2-.1 2.8.8.8.8.4 1.7.8 2.8.3 1.1 1.2 1.7 1.2 2.9s-.9 1.8-1.2 2.9c-.3 1.1.1 2-.8 2.8-.8.8-1.7.4-2.8.8-1.1.3-1.7 1.2-2.9 1.2s-1.8-.9-2.9-1.2c-1.1-.3-2 .1-2.8-.8-.8-.8-.4-1.7-.8-2.8-.3-1.1-1.2-1.7-1.2-2.9s.9-1.8 1.2-2.9c.3-1.1-.1-2 .8-2.8.8-.8 1.7-.4 2.8-.8 1.1-.3 1.7-1.2 2.9-1.2z" />
      <path d="M12 9v6M9 12h6" />
    </svg>
  )
}

export function ClockGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 1.5" />
      <path d="M10 3h4" />
    </svg>
  )
}

export function EnvelopeGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  )
}

export function SparklerGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 20L14 10" />
      <path d="M14 4v3M14 13v3M8 10h3M17 10h3M9.8 5.8l2.1 2.1M16.1 12.1l2.1 2.1M18.2 5.8l-2.1 2.1" />
    </svg>
  )
}

export function FluteToastGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 4h4l-.8 6.5a2 2 0 0 1-2 1.8h-.4a2 2 0 0 1-2-1.8L5 4h2z" />
      <path d="M8 12.3V19M5.5 19h5" />
      <path d="M14.5 4h4l-1.5 6.5a2 2 0 0 1-2 1.6h-.2a2 2 0 0 1-2-1.8L14.5 4z" />
      <path d="M15.8 12.1V19M13.5 19h4.6" />
    </svg>
  )
}

export function SoundNoteGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </svg>
  )
}

export function CloseCrossGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function PlayGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7.5 5.2a1 1 0 0 1 1.52-.85l10.6 6.8a1 1 0 0 1 0 1.7l-10.6 6.8a1 1 0 0 1-1.52-.85V5.2z" />
    </svg>
  )
}

export function PauseGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="6.5" y="4.5" width="4" height="15" rx="1.2" />
      <rect x="13.5" y="4.5" width="4" height="15" rx="1.2" />
    </svg>
  )
}

export function SealIconById({
  seal,
  className,
}: {
  seal: WaxSealId
  className?: string
}) {
  switch (seal) {
    case 'champagne':
      return <FluteToastGlyph className={className} />
    case 'lantern':
      return <LanternGlyph className={className} />
    case 'clock':
      return <ClockGlyph className={className} />
    case 'starburst':
    default:
      return <WaxSealGlyph className={className} />
  }
}
