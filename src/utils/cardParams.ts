export type CardMood = 'midnight-gold' | 'sky-lanterns' | 'champagne-sparkle'

export interface GreetingCardData {
  to: string
  from: string
  msg: string
  mood: CardMood
  hasCustomParams: boolean
}

const VALID_MOODS: readonly CardMood[] = [
  'midnight-gold',
  'sky-lanterns',
  'champagne-sparkle',
]

export const DEFAULT_CARD_DATA: GreetingCardData = {
  to: '',
  from: '',
  msg: 'May the coming year bring quiet mornings, bright laughter, and midnight skies full of new hope.',
  mood: 'midnight-gold',
  hasCustomParams: false,
}

function sanitizeField(raw: string | null, maxLength: number): string {
  if (!raw) return ''
  return raw.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength)
}

export function isValidCardMood(value: string | null): value is CardMood {
  return value !== null && (VALID_MOODS as readonly string[]).includes(value)
}

export function parseGreetingParams(search: string): GreetingCardData {
  const params = new URLSearchParams(search)
  const to = sanitizeField(params.get('to'), 48)
  const from = sanitizeField(params.get('from'), 48)
  const msg = sanitizeField(params.get('msg'), 240)
  const rawMood = params.get('mood')
  const mood: CardMood = isValidCardMood(rawMood) ? rawMood : DEFAULT_CARD_DATA.mood

  const hasCustomParams = Boolean(to || from || msg || isValidCardMood(rawMood))

  return {
    to: to || 'Friend',
    from: from || 'Someone thinking of you',
    msg: msg || DEFAULT_CARD_DATA.msg,
    mood,
    hasCustomParams,
  }
}

export function buildShareUrl(
  baseUrl: string,
  data: Pick<GreetingCardData, 'to' | 'from' | 'msg' | 'mood'>,
): string {
  const cleanBase = baseUrl.split('?')[0]?.split('#')[0] ?? baseUrl
  const params = new URLSearchParams()

  const to = sanitizeField(data.to, 48)
  const from = sanitizeField(data.from, 48)
  const msg = sanitizeField(data.msg, 240)

  if (to) params.set('to', to)
  if (from) params.set('from', from)
  if (msg) params.set('msg', msg)
  params.set('mood', data.mood)

  const query = params.toString()
  return query ? `${cleanBase}?${query}` : cleanBase
}
