/**
 * The 12-season color analysis system.
 * Each season has:
 *   - palette: 6 hex values representing the season
 *   - dominant: the single most representative color (used for season name text)
 *   - descriptor: short tagline shown on the card
 *   - description: prose for the reveal screen
 *   - keywords: 4 tags for the reveal screen
 *   - undertone, depth, chroma: raw classification dimensions
 */

export const SEASONS = {
  'true-spring': {
    name: 'True Spring',
    undertone: 'Warm',
    depth: 'Medium',
    chroma: 'Clear',
    descriptor: 'Warm · Clear · Luminous',
    dominant: '#E8863A',
    palette: ['#F4C97A', '#E8863A', '#D95F2B', '#A8C06E', '#6BAF92', '#F4EAD0'],
    description:
      'You carry the energy of a sunlit morning — warm, clear, and naturally radiant. True Springs shine in golden yellows, coral oranges, and fresh leafy greens. Your coloring has an inherent glow that intensifies with warm, bright hues.',
    keywords: ['Golden', 'Coral', 'Fresh', 'Vivid'],
  },
  'light-spring': {
    name: 'Light Spring',
    undertone: 'Warm',
    depth: 'Light',
    chroma: 'Bright',
    descriptor: 'Warm · Light · Delicate',
    dominant: '#F4A88A',
    palette: ['#FAE3C8', '#F4A88A', '#E8C4A8', '#B8D9B0', '#A8C8D8', '#FDF4EE'],
    description:
      'Light Springs are the palest and most delicate of the warm seasons. Your features have a soft warmth — like peach blossom or champagne light. Pastels with a warm base, soft corals, and powder blues are your magic.',
    keywords: ['Peach', 'Soft', 'Airy', 'Warm'],
  },
  'bright-spring': {
    name: 'Bright Spring',
    undertone: 'Warm',
    depth: 'Medium',
    chroma: 'Vivid',
    descriptor: 'Warm · Vivid · Electric',
    dominant: '#FF5F3B',
    palette: ['#FF9A3C', '#FF5F3B', '#FFCE00', '#00C176', '#00B4D8', '#FFE8D6'],
    description:
      'Bright Springs have the most vivid coloring of all — high contrast, warm undertones, and eyes that sparkle. You command attention in saturated corals, bold oranges, and electric teals. Muted colors will wash you out; brightness is your power.',
    keywords: ['Bold', 'Contrast', 'Electric', 'Warm'],
  },
  'true-summer': {
    name: 'True Summer',
    undertone: 'Cool',
    depth: 'Medium',
    chroma: 'Muted',
    descriptor: 'Cool · Muted · Serene',
    dominant: '#7A9BB8',
    palette: ['#C4D4E4', '#7A9BB8', '#A89CC4', '#D4A8C0', '#8FBCB4', '#EEF2F6'],
    description:
      'True Summers radiate quiet elegance — cool, soft, and effortlessly refined. Your palette is a hazy summer afternoon: dusty blues, muted mauves, and powder roses. Bright or warm colors overwhelm; your strength is in the understated.',
    keywords: ['Muted', 'Dusty', 'Cool', 'Refined'],
  },
  'light-summer': {
    name: 'Light Summer',
    undertone: 'Cool',
    depth: 'Light',
    chroma: 'Muted',
    descriptor: 'Cool · Light · Ethereal',
    dominant: '#B8C8DC',
    palette: ['#E0EAF4', '#B8C8DC', '#CCC0D8', '#DEC0CC', '#B8D4D0', '#F6F8FC'],
    description:
      'Light Summers are the most ethereal of the cool seasons — pale, soft, and luminously cool. Think of early morning mist or frost on glass. Your palette lives in the softest range: icy blues, pale lavenders, and blush pinks.',
    keywords: ['Icy', 'Pale', 'Soft', 'Dreamy'],
  },
  'soft-summer': {
    name: 'Soft Summer',
    undertone: 'Cool',
    depth: 'Medium',
    chroma: 'Muted',
    descriptor: 'Cool · Muted · Blended',
    dominant: '#9BAEB8',
    palette: ['#B8C4CC', '#9BAEB8', '#A8A0B4', '#C0A8AE', '#8CA8A4', '#E8ECF0'],
    description:
      'Soft Summers have the most muted coloring of all seasons — a beautiful, smoky quality where no single feature dominates. Greyed-out tones, dusty rose, sage, and muted teal are your signature. Avoid anything too bright or too dark.',
    keywords: ['Smoky', 'Greyed', 'Blended', 'Subtle'],
  },
  'true-autumn': {
    name: 'True Autumn',
    undertone: 'Warm',
    depth: 'Medium',
    chroma: 'Muted',
    descriptor: 'Warm · Muted · Earthy',
    dominant: '#B8622A',
    palette: ['#D4923A', '#B8622A', '#8C3A2A', '#7A9248', '#5A7858', '#F2E4CC'],
    description:
      'True Autumns are the quintessential warm-muted type — rich, earthy, and deeply grounded. Burnt sienna, olive green, and warm chocolate are made for you. Your coloring has the depth of turning leaves and aged leather.',
    keywords: ['Earthy', 'Rich', 'Warm', 'Grounded'],
  },
  'dark-autumn': {
    name: 'Dark Autumn',
    undertone: 'Warm',
    depth: 'Deep',
    chroma: 'Muted',
    descriptor: 'Warm · Deep · Intense',
    dominant: '#7A3A1E',
    palette: ['#B85A28', '#7A3A1E', '#4A2810', '#5C7030', '#3A5028', '#F0D8C0'],
    description:
      'Dark Autumns are the deepest and most dramatic of the warm seasons. Your rich coloring calls for deep forest greens, dark espresso, and burnt sienna. Pale or cool colors disappear against your natural intensity.',
    keywords: ['Deep', 'Drama', 'Rich', 'Forest'],
  },
  'soft-autumn': {
    name: 'Soft Autumn',
    undertone: 'Warm',
    depth: 'Medium',
    chroma: 'Muted',
    descriptor: 'Warm · Muted · Gentle',
    dominant: '#B89068',
    palette: ['#D4B090', '#B89068', '#9A7850', '#8A9868', '#6A7858', '#F0E4D4'],
    description:
      'Soft Autumns sit at the gentler, more muted edge of the warm spectrum. Your palette has the quality of dried botanicals and faded tapestry — tawny, warm, and wonderfully complex. Neither too light nor too dark, you shine in mid-tone warmth.',
    keywords: ['Tawny', 'Gentle', 'Warm', 'Natural'],
  },
  'true-winter': {
    name: 'True Winter',
    undertone: 'Cool',
    depth: 'Deep',
    chroma: 'Clear',
    descriptor: 'Cool · Clear · Striking',
    dominant: '#1A2A4A',
    palette: ['#1A2A4A', '#2C4A8C', '#C8103C', '#FFFFFF', '#1A1A2E', '#E8E4F0'],
    description:
      'True Winters are high-contrast, cool, and commanding. Snow-white, true black, and vivid jewel tones are your domain. You have the kind of coloring that can carry pure black-and-white — and looks extraordinary in it.',
    keywords: ['High-Contrast', 'Jewel', 'Cool', 'Striking'],
  },
  'dark-winter': {
    name: 'Dark Winter',
    undertone: 'Cool',
    depth: 'Deep',
    chroma: 'Clear',
    descriptor: 'Cool · Deep · Dramatic',
    dominant: '#2A1A3A',
    palette: ['#2A1A3A', '#4A1A5A', '#1A3A4A', '#8C1A3A', '#1A1A2E', '#D0C8E0'],
    description:
      'Dark Winters have the deepest, most dramatic coloring of all — intense, cool, and magnetic. Deep plum, midnight navy, and dark burgundy are your signature. Your depth demands equally deep colors; pastels or warm tones create a disconnect.',
    keywords: ['Dramatic', 'Deep', 'Magnetic', 'Intense'],
  },
  'bright-winter': {
    name: 'Bright Winter',
    undertone: 'Cool',
    depth: 'Medium',
    chroma: 'Vivid',
    descriptor: 'Cool · Vivid · Dynamic',
    dominant: '#0A2A8C',
    palette: ['#0A2A8C', '#E01060', '#00A8D8', '#8C00C8', '#00C8A0', '#F0F0F8'],
    description:
      'Bright Winters have cool undertones with extraordinary clarity and contrast. Electric blue, hot pink, and vivid purple are your superpower. Like Bright Springs, you thrive in saturated color — but yours must be cool-toned to truly electrify.',
    keywords: ['Electric', 'Vivid', 'Cool', 'Dynamic'],
  },
}

export const SEASON_SLUGS = Object.keys(SEASONS)

export function getSeasonBySlug(slug) {
  return SEASONS[slug] || null
}

/**
 * Maps the AI response season name to a slug.
 * e.g. "True Spring" -> "true-spring"
 */
export function seasonNameToSlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-')
}
