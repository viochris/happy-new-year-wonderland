import { assetUrl } from './assetUrl'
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

interface CardPalette {
  bgStart: string
  bgMid: string
  bgEnd: string
  border: string
  divider: string
  accent: string
  text: string
  muted: string
  sealBg: string
}

const THEME_COLORS: Record<CardMood, CardPalette> = {
  'midnight-gold': {
    bgStart: '#121936',
    bgMid: '#0C1228',
    bgEnd: '#070B19',
    border: 'rgba(247, 208, 96, 0.55)',
    divider: 'rgba(247, 208, 96, 0.28)',
    accent: '#F7D060',
    text: '#FAF6EE',
    muted: '#CBD5E8',
    sealBg: 'rgba(7, 11, 25, 0.85)',
  },
  'lantern-amber': {
    bgStart: '#231526',
    bgMid: '#131227',
    bgEnd: '#080B18',
    border: 'rgba(255, 159, 69, 0.55)',
    divider: 'rgba(255, 159, 69, 0.28)',
    accent: '#FF9F45',
    text: '#FAF6EE',
    muted: '#E8D7C8',
    sealBg: 'rgba(18, 11, 23, 0.85)',
  },
  'rose-champagne': {
    bgStart: '#22122A',
    bgMid: '#12142B',
    bgEnd: '#070B19',
    border: 'rgba(244, 114, 182, 0.55)',
    divider: 'rgba(244, 114, 182, 0.28)',
    accent: '#F472B6',
    text: '#FAF6EE',
    muted: '#EAD6EA',
    sealBg: 'rgba(18, 10, 27, 0.85)',
  },
  'moonlight-ivory': {
    bgStart: '#FAF4E8',
    bgMid: '#F4EAD4',
    bgEnd: '#EDE0C4',
    border: 'rgba(183, 121, 31, 0.65)',
    divider: 'rgba(183, 121, 31, 0.30)',
    accent: '#9C6214',
    text: '#131A2E',
    muted: '#3E4A61',
    sealBg: '#FAF6EE',
  },
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function wrapParagraphs(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split(/\n{2,}|\n/).map((p) => p.trim())
  const lines: string[] = []

  paragraphs.forEach((paragraph, pIdx) => {
    if (!paragraph) return
    const words = paragraph.split(/\s+/).filter(Boolean)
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
    if (pIdx < paragraphs.length - 1) {
      lines.push('') // blank line between paragraphs
    }
  })

  return lines
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

function getSealSvgInner(seal: WaxSealId): string {
  switch (seal) {
    case 'lantern':
      return '<path d="M12 2v3"/><path d="M8 5h8"/><path d="M7 8c0-1.7 2.2-3 5-3s5 1.3 5 3v6c0 2.5-2.2 4.5-5 4.5S7 16.5 7 14V8z"/><path d="M9.5 18.5h5"/><path d="M12 10v3"/>'
    case 'clock':
      return '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M10 3h4"/>'
    case 'champagne':
      return '<path d="M7 4h4l-.8 6.5a2 2 0 0 1-2 1.8h-.4a2 2 0 0 1-2-1.8L5 4h2z"/><path d="M8 12.3V19M5.5 19h5"/><path d="M14.5 4h4l-1.5 6.5a2 2 0 0 1-2 1.6h-.2a2 2 0 0 1-2-1.8L14.5 4z"/><path d="M15.8 12.1V19M13.5 19h4.6"/>'
    case 'starburst':
    default:
      return '<circle cx="12" cy="12" r="7"/><path d="M12 3.5c1.2 0 1.8.9 2.9 1.2 1.1.3 2-.1 2.8.8.8.8.4 1.7.8 2.8.3 1.1 1.2 1.7 1.2 2.9s-.9 1.8-1.2 2.9c-.3 1.1.1 2-.8 2.8-.8.8-1.7.4-2.8.8-1.1.3-1.7 1.2-2.9 1.2s-1.8-.9-2.9-1.2c-1.1-.3-2 .1-2.8-.8-.8-.8-.4-1.7-.8-2.8-.3-1.1-1.2-1.7-1.2-2.9s.9-1.8 1.2-2.9c.3-1.1-.1-2 .8-2.8.8-.8 1.7-.4 2.8-.8 1.1-.3 1.7-1.2 2.9-1.2z"/><path d="M12 9v6M9 12h6"/>'
  }
}

function loadSealImage(seal: WaxSealId, color: string): Promise<HTMLImageElement | null> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${getSealSvgInner(seal)}</svg>`
  return loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`)
}

export async function renderCardToPngDataUrl(
  options: ExportCardOptions,
): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready
    } catch {
      // Continue with fallback fonts if font loading throws
    }
  }

  const palette = THEME_COLORS[options.mood]
  const [stampImg, sealImg] = await Promise.all([
    loadImage(assetUrl('media/poster-summer.jpg')),
    loadSealImage(options.seal, palette.accent),
  ])

  const width = 1200
  const padX = 88
  const innerW = width - padX * 2
  const fontFamily = FONT_STACK[options.font]

  const bodySize =
    options.font === 'great-vibes'
      ? 42
      : options.font === 'dancing-script' || options.font === 'caveat'
        ? 36
        : 31
  const lineHeight = options.font === 'great-vibes' ? bodySize * 1.42 : bodySize * 1.5

  // Measure lines first so height fits the full 2-paragraph card cleanly
  const measureCanvas = document.createElement('canvas')
  const mCtx = measureCanvas.getContext('2d')
  if (!mCtx) return ''
  mCtx.font = `400 ${bodySize}px ${fontFamily}`
  const bodyLines = wrapParagraphs(mCtx, options.msg, innerW)

  const headerHeight = 200
  const salutationSpace = 110
  const bodyHeight = bodyLines.reduce(
    (sum, line) => sum + (line === '' ? lineHeight * 0.65 : lineHeight),
    0,
  )
  const footerHeight = 230
  const height = Math.max(820, Math.ceil(headerHeight + salutationSpace + bodyHeight + footerHeight))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // Rounded outer card gradient matching StageKeepsake
  drawRoundedRect(ctx, 18, 18, width - 36, height - 36, 32)
  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, palette.bgStart)
  grad.addColorStop(0.5, palette.bgMid)
  grad.addColorStop(1, palette.bgEnd)
  ctx.fillStyle = grad
  ctx.fill()
  ctx.strokeStyle = palette.border
  ctx.lineWidth = 4
  ctx.stroke()

  // Postmark badge (-2 deg tilt)
  ctx.save()
  ctx.translate(padX, 92)
  ctx.rotate((-2 * Math.PI) / 180)
  const postmarkText = `HAPPY NEW YEAR · JAN 01 · ${options.year}`
  ctx.font = '600 20px "JetBrains Mono", monospace'
  const pmW = ctx.measureText(postmarkText).width + 36
  drawRoundedRect(ctx, 0, -26, pmW, 44, 10)
  ctx.strokeStyle = palette.border
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = palette.accent
  ctx.fillText(postmarkText, 18, 3)
  ctx.restore()

  ctx.fillStyle = palette.muted
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif'
  ctx.fillText('Air Mail Keepsake · New Year Edition', padX, 146)

  // Perforated Postage Stamp (+2 deg tilt)
  ctx.save()
  ctx.translate(width - padX - 70, 108)
  ctx.rotate((2 * Math.PI) / 180)
  drawRoundedRect(ctx, -66, -54, 132, 108, 8)
  ctx.fillStyle = '#FAF6EE'
  ctx.shadowColor = 'rgba(7, 11, 25, 0.42)'
  ctx.shadowBlur = 16
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.setLineDash([5, 4])
  ctx.strokeStyle = 'rgba(7, 11, 25, 0.45)'
  ctx.lineWidth = 2
  drawRoundedRect(ctx, -60, -48, 120, 96, 5)
  ctx.stroke()
  ctx.setLineDash([])
  if (stampImg) {
    ctx.save()
    drawRoundedRect(ctx, -54, -42, 108, 84, 4)
    ctx.clip()
    ctx.drawImage(stampImg, -54, -42, 108, 84)
    ctx.restore()
  } else {
    ctx.fillStyle = '#0B1024'
    ctx.fillRect(-54, -42, 108, 84)
  }
  ctx.restore()

  // Top divider
  ctx.strokeStyle = palette.divider
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(padX, headerHeight)
  ctx.lineTo(width - padX, headerHeight)
  ctx.stroke()

  // Salutation
  ctx.fillStyle = palette.accent
  const salutationSize = options.font === 'great-vibes' ? 74 : 58
  ctx.font = `600 ${salutationSize}px ${fontFamily}`
  ctx.fillText(`Dear ${options.to || 'My Friend'},`, padX, headerHeight + 82)

  // Body paragraphs
  ctx.fillStyle = palette.text
  ctx.font = `400 ${bodySize}px ${fontFamily}`
  let cursorY = headerHeight + salutationSpace + 44
  for (const line of bodyLines) {
    if (line === '') {
      cursorY += lineHeight * 0.65
      continue
    }
    ctx.fillText(line, padX, cursorY)
    cursorY += lineHeight
  }

  // Bottom divider
  const dividerY = height - footerHeight + 18
  ctx.strokeStyle = palette.divider
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(padX, dividerY)
  ctx.lineTo(width - padX, dividerY)
  ctx.stroke()

  // Signature block
  ctx.fillStyle = palette.muted
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif'
  ctx.fillText(`CELEBRATION TOAST · ${options.year}`, padX, dividerY + 46)

  ctx.fillStyle = palette.accent
  const sigSize = options.font === 'great-vibes' ? 58 : 44
  ctx.font = `600 ${sigSize}px ${fontFamily}`
  ctx.fillText('Warmly,', padX, dividerY + 102)
  ctx.fillText(options.from || 'Silvio Christian, Joe', padX, dividerY + 102 + Math.round(sigSize * 1.15))

  // Wax Seal Badge
  const sealCx = width - padX - 46
  const sealCy = dividerY + 104
  ctx.beginPath()
  ctx.arc(sealCx, sealCy, 46, 0, Math.PI * 2)
  ctx.fillStyle = palette.sealBg
  ctx.fill()
  ctx.strokeStyle = palette.accent
  ctx.lineWidth = 3
  ctx.stroke()
  if (sealImg) {
    ctx.drawImage(sealImg, sealCx - 24, sealCy - 24, 48, 48)
  }

  return canvas.toDataURL('image/png')
}
