import type { CardFontId, CardMood, WaxSealId } from './cardParams'

interface ExportCardOptions {
  to: string
  from: string
  msg: string
  mood: CardMood
  font: CardFontId
  seal: WaxSealId
  year: number
}

const FONT_STACK: Record<CardFontId, string> = {
  'great-vibes': '"Great Vibes", Georgia, cursive',
  'dancing-script': '"Dancing Script", Georgia, cursive',
  caveat: '"Caveat", Georgia, cursive',
  cormorant: '"Cormorant Garamond", Georgia, serif',
  playfair: '"Playfair Display", Georgia, serif',
}

const THEME_COLORS: Record<
  CardMood,
  { bgTop: string; bgBottom: string; border: string; accent: string; text: string; muted: string }
> = {
  'midnight-gold': {
    bgTop: '#121936',
    bgBottom: '#070B19',
    border: '#F7D060',
    accent: '#F7D060',
    text: '#FAF6EE',
    muted: '#CBD5E8',
  },
  'lantern-amber': {
    bgTop: '#241728',
    bgBottom: '#090C1C',
    border: '#FF9F45',
    accent: '#FF9F45',
    text: '#FAF6EE',
    muted: '#E2D4C4',
  },
  'rose-champagne': {
    bgTop: '#23132B',
    bgBottom: '#090C1B',
    border: '#F472B6',
    accent: '#F472B6',
    text: '#FAF6EE',
    muted: '#E8D5E8',
  },
  'moonlight-ivory': {
    bgTop: '#FAF4E8',
    bgBottom: '#EFE4CE',
    border: '#B7791F',
    accent: '#9C6214',
    text: '#131A2E',
    muted: '#4A5568',
  },
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, 12)
}

export function renderCardToPngDataUrl(options: ExportCardOptions): string {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 840
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const palette = THEME_COLORS[options.mood]
  const fontFamily = FONT_STACK[options.font]

  const grad = ctx.createLinearGradient(0, 0, 1200, 840)
  grad.addColorStop(0, palette.bgTop)
  grad.addColorStop(1, palette.bgBottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1200, 840)

  // Double Art-Deco Frame
  ctx.strokeStyle = palette.border
  ctx.lineWidth = 4
  ctx.strokeRect(36, 36, 1128, 768)
  ctx.lineWidth = 1.5
  ctx.globalAlpha = 0.55
  ctx.strokeRect(52, 52, 1096, 736)
  ctx.globalAlpha = 1

  // Postmark Badge
  ctx.fillStyle = palette.accent
  ctx.font = '600 20px "JetBrains Mono", monospace'
  ctx.fillText(`HAPPY NEW YEAR ${options.year} · POSTMARK JAN 01`, 92, 118)

  // Salutation
  ctx.fillStyle = palette.accent
  ctx.font = `600 58px ${fontFamily}`
  ctx.fillText(`Dear ${options.to || 'Friend'},`, 92, 224)

  // Body Message
  ctx.fillStyle = palette.text
  const bodySize = options.font === 'great-vibes' ? 38 : 30
  ctx.font = `500 ${bodySize}px ${fontFamily}`
  const lines = wrapLines(ctx, options.msg, 1010)
  let y = 296
  for (const line of lines) {
    ctx.fillText(line, 92, y)
    y += bodySize * 1.42
  }

  // Divider & Signature
  ctx.strokeStyle = palette.border
  ctx.globalAlpha = 0.35
  ctx.beginPath()
  ctx.moveTo(92, 668)
  ctx.lineTo(1108, 668)
  ctx.stroke()
  ctx.globalAlpha = 1

  ctx.fillStyle = palette.muted
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif'
  ctx.fillText(`SEAL: ${options.seal.toUpperCase()}`, 92, 718)

  ctx.fillStyle = palette.accent
  ctx.font = `600 46px ${fontFamily}`
  ctx.fillText(`Warmly, ${options.from || 'Alex'}`, 92, 764)

  return canvas.toDataURL('image/png')
}
