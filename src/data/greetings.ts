import type { CardMood } from '../utils/cardParams'

export interface CelebrationMascot {
  id: string
  name: string
  role: string
  imagePath: string
  alt: string
  toasts: readonly string[]
}

export interface SkyEnvelopeWish {
  id: string
  label: string
  title: string
  wish: string
  quote: string
  mediaPath: string
  mediaAlt: string
  mediaCaption: string
  offsetClass: string
}

export interface CardMoodMeta {
  id: CardMood
  label: string
  subtitle: string
  accentHex: string
  cardGradient: string
  borderClass: string
  sealColor: string
}

export const CELEBRATION_MASCOTS: readonly CelebrationMascot[] = [
  {
    id: 'bear',
    name: 'Barnaby Bear',
    role: 'Keeper of Warm Sparklers',
    imagePath: 'media/mascot-bear.svg',
    alt: 'Cozy storybook bear in a champagne gold scarf holding a bright New Year sparkler under a midnight sky',
    toasts: [
      'Cheers to fresh beginnings and cozy winter mornings!',
      'May your year glow softly like a rooftop sparkler at midnight.',
      'Sending you a pocket full of warmth for every season ahead.',
      'Here is to slow laughter, kind company, and golden evenings!',
    ],
  },
  {
    id: 'clock',
    name: 'Tickton Watch',
    role: 'Herald of Midnight',
    imagePath: 'media/mascot-clock.svg',
    alt: 'Friendly antique brass pocket watch mascot with rosy cheeks pointing toward midnight',
    toasts: [
      'Every second left in tonight is a tiny bridge to something wonderful.',
      'Do not rush the clock: savor the quiet moments right before midnight!',
      'May the hours ahead give you plenty of time for what you truly love.',
      'Twelve chimes are waiting just beyond the horizon. Happy New Year!',
    ],
  },
  {
    id: 'toast',
    name: 'The Midnight Toast',
    role: 'Effervescence & Joy',
    imagePath: 'media/mascot-toast.svg',
    alt: 'Two crystal champagne flutes clinking gently with golden bubbles and rose gold confetti ribbons',
    toasts: [
      'Raise a glass to the friends who made this past year lighter!',
      'May your celebrations be heartfelt and your table always welcoming.',
      'Clink! Here is to health, courage, and quiet everyday magic.',
      'Sparkling wishes for bright days and peaceful nights all year long!',
    ],
  },
]

export const SKY_ENVELOPE_WISHES: readonly SkyEnvelopeWish[] = [
  {
    id: 'lantern-calm',
    label: 'First Lantern',
    title: 'A Year of Gentle Mornings',
    wish: 'May the coming year greet you softly, with unhurried coffee, warm sunlight across your desk, and peace that stays past January.',
    quote: 'Write it on your heart that every day is the best day in the year. (Ralph Waldo Emerson)',
    mediaPath: 'media/sparkler-loop.gif',
    mediaAlt: 'Golden multi-burst celebratory fireworks sparkling against a midnight sky',
    mediaCaption: 'Golden sky bursts for peaceful beginnings',
    offsetClass: 'md:translate-y-0',
  },
  {
    id: 'lantern-courage',
    label: 'Second Lantern',
    title: 'Quiet Courage for New Roads',
    wish: 'May every door you hesitate to knock on open warmly, and may you trust how far you have already come.',
    quote: 'Cheers to a new year and another chance for us to get it right. (Oprah Winfrey)',
    mediaPath: 'media/fireworks-loop.gif',
    mediaAlt: 'Colorful celebratory fireworks bursting across a dark night sky',
    mediaCaption: 'Sky blooms celebrating bold new chapters',
    offsetClass: 'md:translate-y-8',
  },
  {
    id: 'lantern-kinship',
    label: 'Third Lantern',
    title: 'Long Tables & Familiar Voices',
    wish: 'May your home stay full of shared stories, spontaneous dinners, and friends who feel like shelter.',
    quote: 'We will open the book. Its pages are blank. We are going to put words on them ourselves. (Edith Lovejoy Pierce)',
    mediaPath: 'media/sparkler-loop.gif',
    mediaAlt: 'Animated golden fireworks blooming against midnight darkness',
    mediaCaption: 'Warmth shared among friends',
    offsetClass: 'md:-translate-y-4',
  },
  {
    id: 'lantern-wonder',
    label: 'Fourth Lantern',
    title: 'Moments Worth Remembering',
    wish: 'May you find small wonders in ordinary Tuesdays, music in crowded kitchens, and stars worth stepping outside to see.',
    quote: 'Learn from yesterday, live for today, hope for tomorrow. (Albert Einstein)',
    mediaPath: 'media/fireworks-loop.gif',
    mediaAlt: 'Animated festive fireworks lighting up the midnight horizon',
    mediaCaption: 'Midnight sky celebration',
    offsetClass: 'md:translate-y-6',
  },
  {
    id: 'lantern-health',
    label: 'Fifth Lantern',
    title: 'Steady Health & Deep Rest',
    wish: 'May your shoulders drop away from yesterday, may your sleep come easily, and may joy find you without effort.',
    quote: 'For last years words belong to last years language, and next years words await another voice. (T. S. Eliot)',
    mediaPath: 'media/sparkler-loop.gif',
    mediaAlt: 'Looping celebratory fireworks cascading across the night sky',
    mediaCaption: 'Steady light into the new year',
    offsetClass: 'md:-translate-y-2',
  },
  {
    id: 'lantern-gratitude',
    label: 'Sixth Lantern',
    title: 'Grace for What Comes Next',
    wish: 'Thank you for every kindness shown along the way. May the new year return that generosity to you tenfold.',
    quote: 'Approach the new year with resolve to find the opportunities hidden in each new day. (Michael Josephson)',
    mediaPath: 'media/fireworks-loop.gif',
    mediaAlt: 'Celebratory fireworks display',
    mediaCaption: 'A salute to kindness and gratitude',
    offsetClass: 'md:translate-y-5',
  },
]

export const CARD_MOODS: readonly CardMoodMeta[] = [
  {
    id: 'midnight-gold',
    label: 'Midnight Gold Fireworks',
    subtitle: 'Deep indigo stationery with champagne foil border',
    accentHex: '#F7D060',
    cardGradient: 'from-[#0F162E] via-[#0B1124] to-[#070B19]',
    borderClass: 'border-[#F7D060]/45',
    sealColor: '#F7D060',
  },
  {
    id: 'sky-lanterns',
    label: 'Cozy Sky Lanterns',
    subtitle: 'Warm amber candlelight glow over twilight velvet',
    accentHex: '#FF9F45',
    cardGradient: 'from-[#1C1423] via-[#121327] to-[#080B18]',
    borderClass: 'border-[#FF9F45]/50',
    sealColor: '#FF9F45',
  },
  {
    id: 'champagne-sparkle',
    label: 'Champagne Sparkle',
    subtitle: 'Celebratory rose gold shimmer and pearl highlights',
    accentHex: '#F472B6',
    cardGradient: 'from-[#1D132A] via-[#10152B] to-[#070B19]',
    borderClass: 'border-[#F472B6]/45',
    sealColor: '#F472B6',
  },
]

export const QUICK_WISH_TEMPLATES: readonly { label: string; text: string }[] = [
  {
    label: 'Warm & Heartfelt',
    text: 'Wishing you a year overflowing with calm mornings, good health, and moments that make you smile without even trying.',
  },
  {
    label: 'Champagne Toast',
    text: 'Raising a glass to everything you achieved and every bright adventure waiting on the other side of midnight!',
  },
  {
    label: 'Cozy Lantern Wish',
    text: 'Sending a sky lantern full of gratitude your way. May every dream you carry into this year glow brightly.',
  },
]
