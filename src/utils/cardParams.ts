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
  to: 'My Friend',
  from: 'Silvio Christian, Joe',
  msg: [
    'As the final seconds of this year drift gently toward midnight, I wanted to pause and send you a warm wish from the heart. Thank you for every conversation, every shared laugh, and every quiet moment of kindness that made this past year brighter and lighter to walk through.',
    'May the new year open softly for you with calm mornings, steady health, and homes filled with warmth and good company. I hope every dream you carry into the coming months finds room to grow, and that every new season brings you peace, courage, and countless reasons to smile.',
  ].join('\n\n'),
  mood: 'midnight-gold',
  font: 'great-vibes',
  seal: 'starburst',
  hasCustomParams: false,
}

function sanitizeField(raw: string | null, maxLength: number): string {
  if (!raw) return ''
  return raw.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength)
}

function sanitizeMessage(raw: string | null, maxLength: number): string {
  if (!raw) return ''
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\t+/g, ' ')
    .trim()
    .slice(0, maxLength)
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
  const msg = sanitizeMessage(params.get('msg'), 1200)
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
  const msg = sanitizeMessage(data.msg, 1200)

  if (to) params.set('to', to)
  if (from) params.set('from', from)
  if (msg) params.set('msg', msg)
  params.set('mood', data.mood)
  params.set('font', data.font)
  params.set('seal', data.seal)

  const query = params.toString()
  return query ? `${cleanBase}?${query}` : cleanBase
}
