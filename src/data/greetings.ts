import type { CardFontId, CardMood, WaxSealId } from '../utils/cardParams'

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
  cardBgClass: string
  borderClass: string
  textColorClass: string
  mutedColorClass: string
  dividerClass: string
  sealBgClass: string
  isLightPaper?: boolean
}

export interface CardFontMeta {
  id: CardFontId
  label: string
  className: string
  sampleText: string
}

export interface WaxSealMeta {
  id: WaxSealId
  label: string
}

export interface FireworksVideoClip {
  id: string
  title: string
  location: string
  videoPath: string
  posterPath: string
  caption: string
}

export interface LoungeScene {
  id: string
  title: string
  subtitle: string
  imagePath: string
  videoPath?: string
  posterPath?: string
  alt: string
}

export const FIREWORKS_VIDEOS: readonly FireworksVideoClip[] = [
  {
    id: 'summer-sky',
    title: 'Grand Finale',
    location: 'Night Sky Show',
    videoPath: 'media/fireworks-summer.mp4',
    posterPath: 'media/poster-summer.jpg',
    caption: 'Full sky finale filled with glowing bursts and celebration.',
  },
  {
    id: 'malta-harbor',
    title: 'Harbor Festival',
    location: 'St. Pauls Bay, Malta',
    videoPath: 'media/fireworks-malta.mp4',
    posterPath: 'media/poster-malta.jpg',
    caption: 'International fireworks lighting up the waterfront night.',
  },
  {
    id: 'buenos-aires',
    title: 'City Skyline',
    location: 'Buenos Aires',
    videoPath: 'media/fireworks-buenos-aires.mp4',
    posterPath: 'media/poster-buenos-aires.jpg',
    caption: 'Midnight street lights and fireworks celebrating the New Year.',
  },
]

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
      'Do not rush the clock, savor the quiet moments right before midnight!',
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
    offsetClass: 'sm:translate-y-0',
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
    offsetClass: 'sm:translate-y-4',
  },
  {
    id: 'lantern-kinship',
    label: 'Third Lantern',
    title: 'Long Tables & Familiar Voices',
    wish: 'May your home stay full of shared stories, spontaneous dinners, and friends who feel like shelter.',
    quote: 'We will open the book. Its pages are blank. We are going to put words on them ourselves. (Edith Lovejoy Pierce)',
    mediaPath: 'media/ny-sky-lanterns.jpg',
    mediaAlt: 'Hundreds of warm paper sky lanterns rising together into a twilight festival sky',
    mediaCaption: 'Shared lanterns rising into the night',
    offsetClass: 'sm:-translate-y-2',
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
    offsetClass: 'sm:translate-y-3',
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
    offsetClass: 'sm:-translate-y-1',
  },
  {
    id: 'lantern-gratitude',
    label: 'Sixth Lantern',
    title: 'Grace for What Comes Next',
    wish: 'Thank you for every kindness shown along the way. May the new year return that generosity to you tenfold.',
    quote: 'Approach the new year with resolve to find the opportunities hidden in each new day. (Michael Josephson)',
    mediaPath: 'media/ny-skyline-fireworks.jpg',
    mediaAlt: 'New Year fireworks illuminating the night skyline and river reflections',
    mediaCaption: 'A salute to kindness and gratitude',
    offsetClass: 'sm:translate-y-2',
  },
]

export const LOUNGE_SCENES: readonly LoungeScene[] = [
  {
    id: 'nagaoka-starmine',
    title: 'Nagaoka Starmine',
    subtitle: 'Wide panoramic bursts glowing across the riverfront sky',
    imagePath: 'media/poster-lounge-nagaoka.jpg',
    videoPath: 'media/lounge-nagaoka.mp4',
    posterPath: 'media/poster-lounge-nagaoka.jpg',
    alt: 'Panoramic Nagaoka festival fireworks blooming in gold, coral, green, and violet above the water',
  },
  {
    id: 'tokyo-sparklers',
    title: 'Tokyo Sparklers',
    subtitle: 'Warm handheld sparklers glowing through the midnight air',
    imagePath: 'media/poster-lounge-sparklers.jpg',
    videoPath: 'media/lounge-sparklers.mp4',
    posterPath: 'media/poster-lounge-sparklers.jpg',
    alt: 'Hands holding bright golden sparklers scattering warm embers in the night',
  },
  {
    id: 'rome-horizon',
    title: 'Rome Horizon',
    subtitle: 'Crimson and silver fireworks rising above the evening skyline',
    imagePath: 'media/poster-lounge-rome.jpg',
    videoPath: 'media/lounge-rome.mp4',
    posterPath: 'media/poster-lounge-rome.jpg',
    alt: 'Bright magenta and silver fireworks bursting over the night horizon in Rome',
  },
]

export const CARD_MOODS: readonly CardMoodMeta[] = [
  {
    id: 'midnight-gold',
    label: 'Midnight Gold',
    subtitle: 'Deep indigo stationery with champagne foil trim',
    accentHex: '#F7D060',
    cardBgClass: 'bg-gradient-to-br from-[#121936] via-[#0C1228] to-[#070B19]',
    borderClass: 'border-[#F7D060]/55',
    textColorClass: 'text-[#FAF6EE]',
    mutedColorClass: 'text-[#CBD5E8]',
    dividerClass: 'border-[#F7D060]/25',
    sealBgClass: 'bg-[#070B19]/80 border-[#F7D060]/45',
  },
  {
    id: 'lantern-amber',
    label: 'Lantern Amber',
    subtitle: 'Warm twilight plum with ember candlelight border',
    accentHex: '#FF9F45',
    cardBgClass: 'bg-gradient-to-br from-[#231526] via-[#131227] to-[#080B18]',
    borderClass: 'border-[#FF9F45]/55',
    textColorClass: 'text-[#FAF6EE]',
    mutedColorClass: 'text-[#E8D7C8]',
    dividerClass: 'border-[#FF9F45]/25',
    sealBgClass: 'bg-[#120B17]/80 border-[#FF9F45]/45',
  },
  {
    id: 'rose-champagne',
    label: 'Rose Champagne',
    subtitle: 'Velvet plum night with celebratory rose gold foil',
    accentHex: '#F472B6',
    cardBgClass: 'bg-gradient-to-br from-[#22122A] via-[#12142B] to-[#070B19]',
    borderClass: 'border-[#F472B6]/55',
    textColorClass: 'text-[#FAF6EE]',
    mutedColorClass: 'text-[#EAD6EA]',
    dividerClass: 'border-[#F472B6]/25',
    sealBgClass: 'bg-[#120A1B]/80 border-[#F472B6]/45',
  },
  {
    id: 'moonlight-ivory',
    label: 'Moonlight Ivory',
    subtitle: 'Warm cotton parchment with deep midnight ink',
    accentHex: '#9C6214',
    cardBgClass: 'bg-gradient-to-br from-[#FAF4E8] via-[#F4EAD4] to-[#EDE0C4]',
    borderClass: 'border-[#B7791F]/65',
    textColorClass: 'text-[#131A2E]',
    mutedColorClass: 'text-[#3E4A61]',
    dividerClass: 'border-[#B7791F]/30',
    sealBgClass: 'bg-[#FAF6EE] border-[#B7791F]/55',
    isLightPaper: true,
  },
]

export const CARD_FONTS: readonly CardFontMeta[] = [
  {
    id: 'great-vibes',
    label: 'Great Vibes',
    className: 'font-calligraphy',
    sampleText: 'Calligraphic Script',
  },
  {
    id: 'dancing-script',
    label: 'Dancing Script',
    className: 'font-cursive',
    sampleText: 'Warm Cursive',
  },
  {
    id: 'caveat',
    label: 'Caveat',
    className: 'font-hand',
    sampleText: 'Handwritten Note',
  },
  {
    id: 'cormorant',
    label: 'Cormorant',
    className: 'font-display',
    sampleText: 'Editorial Serif',
  },
  {
    id: 'playfair',
    label: 'Playfair',
    className: 'font-editorial',
    sampleText: 'Classic Press',
  },
]

export const WAX_SEALS: readonly WaxSealMeta[] = [
  { id: 'starburst', label: 'Starburst Crest' },
  { id: 'champagne', label: 'Champagne Flutes' },
  { id: 'lantern', label: 'Sky Lantern' },
  { id: 'clock', label: 'Midnight Chime' },
]

export const QUICK_WISH_TEMPLATES: readonly { label: string; text: string }[] = [
  {
    label: 'Warm & Heartfelt',
    text: [
      'As the new year arrives, I wish you calm mornings, steady health, and small moments that make you smile without even trying. Thank you for the warmth, patience, and kindness you brought into the days behind us.',
      'May every quiet effort you made this past year blossom into something wonderful in the months ahead. Wishing you bright skies, peaceful nights, and people who always make you feel right at home.',
    ].join('\n\n'),
  },
  {
    label: 'Champagne Toast',
    text: [
      'Raising a tall glass to everything you overcame, every memory that kept you warm, and every lesson that helped you grow stronger throughout the past year.',
      'May this new year surprise you with bold opportunities, unforgettable laughter, and good company wherever you go. Cheers to fresh chapters and golden nights ahead!',
    ].join('\n\n'),
  },
  {
    label: 'Cozy Lantern Wish',
    text: [
      'Sending a glowing sky lantern filled with gratitude your way tonight. Thank you for bringing light, honesty, and steady encouragement into the year we are leaving behind.',
      'May every hope you carry quietly in your heart rise brightly and find its way home throughout the coming year, bringing comfort when things are busy and joy in every celebration.',
    ].join('\n\n'),
  },
  {
    label: 'Family Blessing',
    text: [
      'May our family gather often around warm tables, share endless stories and laughter, and walk into the new year hand in hand with grateful hearts.',
      'Wishing everyone health that stays strong, homes filled with peace and comfort, and countless happy milestones worth celebrating together all year long.',
    ].join('\n\n'),
  },
]
