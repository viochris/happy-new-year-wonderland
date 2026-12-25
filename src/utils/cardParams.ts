export type CardMood =
  | 'midnight-gold'
  | 'lantern-amber'
  | 'rose-champagne'
  | 'moonlight-ivory'

export type CardFontId =
  | 'great-vibes'
  | 'dancing-script'
  | 'caveat'
  | 'cormorant'
  | 'playfair'

export type WaxSealId = 'starburst' | 'champagne' | 'lantern' | 'clock'

export interface GreetingCardData {
  to: string
  from: string
  msg: string
  mood: CardMood
  font: CardFontId
  seal: WaxSealId
  hasCustomParams: boolean
}

const VALID_MOODS: readonly CardMood[] = [
  'midnight-gold',
  'lantern-amber',
  'rose-champagne',
  'moonlight-ivory',
]

const LEGACY_MOOD_MAP: Record<string, CardMood> = {
  'sky-lanterns': 'lantern-amber',
  'champagne-sparkle': 'rose-champagne',
}

const VALID_FONTS: readonly CardFontId[] = [
  'great-vibes',
  'dancing-script',
  'caveat',
  'cormorant',
  'playfair',
]

const VALID_SEALS: readonly WaxSealId[] = [
  'starburst',
  'champagne',
  'lantern',
  'clock',
]

export const DEFAULT_CARD_DATA: GreetingCardData = {
  to: 'Friend',
  from: 'Someone thinking of you',
  msg: 'As the final seconds of this year fade into midnight, I wanted to send you a heartfelt wish from afar. May the new year greet you with calm mornings, good health, warm gatherings around full tables, and quiet moments of joy. Thank you for every kindness and laugh we shared. Here is to brave dreams, gentle days, and brighter horizons waiting ahead of you.',
  mood: 'midnight-gold',
  font: 'great-vibes',
  seal: 'starburst',
  hasCustomParams: false,
}

function sanitizeField(raw: string | null, maxLength: number): string {
  if (!raw) return ''
  return raw.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength)
}

export function normalizeCardMood(value: string | null): CardMood | null {
  if (!value) return null
  if ((VALID_MOODS as readonly string[]).includes(value)) {
    return value as CardMood
  }
  return LEGACY_MOOD_MAP[value] ?? null
}

export function isValidCardFont(value: string | null): value is CardFontId {
  return value !== null && (VALID_FONTS as readonly string[]).includes(value)
}

export function isValidWaxSeal(value: string | null): value is WaxSealId {
  return value !== null && (VALID_SEALS as readonly string[]).includes(value)
}

export function parseGreetingParams(search: string): GreetingCardData {
  const params = new URLSearchParams(search)
  const to = sanitizeField(params.get('to'), 48)
  const from = sanitizeField(params.get('from'), 48)
  const msg = sanitizeField(params.get('msg'), 600)
  const normalizedMood = normalizeCardMood(params.get('mood'))
  const rawFont = params.get('font')
  const rawSeal = params.get('seal')

  const mood: CardMood = normalizedMood ?? DEFAULT_CARD_DATA.mood
  const font: CardFontId = isValidCardFont(rawFont)
    ? rawFont
    : DEFAULT_CARD_DATA.font
  const seal: WaxSealId = isValidWaxSeal(rawSeal)
    ? rawSeal
    : DEFAULT_CARD_DATA.seal

  const hasCustomParams = Boolean(
    to ||
      from ||
      msg ||
      normalizedMood ||
      isValidCardFont(rawFont) ||
      isValidWaxSeal(rawSeal),
  )

  return {
    to: to || DEFAULT_CARD_DATA.to,
    from: from || DEFAULT_CARD_DATA.from,
    msg: msg || DEFAULT_CARD_DATA.msg,
    mood,
    font,
    seal,
    hasCustomParams,
  }
}

export function buildShareUrl(
  baseUrl: string,
  data: Pick<GreetingCardData, 'to' | 'from' | 'msg' | 'mood' | 'font' | 'seal'>,
): string {
  const cleanBase = baseUrl.split('?')[0]?.split('#')[0] ?? baseUrl
  const params = new URLSearchParams()

  const to = sanitizeField(data.to, 48)
  const from = sanitizeField(data.from, 48)
  const msg = sanitizeField(data.msg, 600)

  if (to) params.set('to', to)
  if (from) params.set('from', from)
  if (msg) params.set('msg', msg)
  params.set('mood', data.mood)
  params.set('font', data.font)
  params.set('seal', data.seal)

  const query = params.toString()
  return query ? `${cleanBase}?${query}` : cleanBase
}
