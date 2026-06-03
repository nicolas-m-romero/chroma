/**
 * Generate personalized analysis descriptions based on user's measured features.
 * References specific eye/hair/skin characteristics to make the result feel personal.
 */

export function generatePersonalizedDescription(result) {
  const {
    season,
    eye_color,
    hair_color,
    skin_undertone,
    contrast_level,
  } = result

  // Feature descriptors for building sentences
  const eyeDescriptor = formatFeature(eye_color)
  const hairDescriptor = formatFeature(hair_color)
  const skinDescriptor = formatFeature(skin_undertone)
  const contrastPhrase = formatContrast(contrast_level)

  // Season-specific templates
  const templates = {
    'true-spring': `Your ${eyeDescriptor} eyes and ${contrastPhrase} create a naturally radiant presence. True Springs like you shine brightest in golden yellows, coral oranges, and fresh leafy greens — colors that echo the warmth and clarity already present in your features.`,
    'light-spring': `With your ${hairDescriptor} hair and ${eyeDescriptor} eyes set against a luminous complexion, you embody the delicate warmth of Light Spring. Pastels with a golden undertone, soft corals, and powder blues amplify the softness that's already your strength.`,
    'bright-spring': `Your ${contrastPhrase} and ${eyeDescriptor} eyes give you natural presence and sparkle. Bright Springs command attention, and you're no exception — saturated corals, bold oranges, and electric teals are where you come alive. Muted colors diminish what's inherently vivid about you.`,
    'true-summer': `Your ${skinDescriptor} undertone and ${eyeDescriptor} eyes convey a quiet elegance that True Summer captures perfectly. The hazy palette of dusty blues, muted mauves, and powder roses lets your natural refinement shine without overwhelming your subtle coloring.`,
    'light-summer': `Pale and luminously cool, you're the ethereal spirit of Light Summer. Your ${hairDescriptor} hair and soft features find their match in icy blues, pale lavenders, and blush pinks — like early morning mist or frost catching the light.`,
    'soft-summer': `Your ${eyeDescriptor} eyes and beautifully blended, muted coloring define Soft Summer. Neither ${contrastPhrase} nor particularly pale, you have a smoky, sophisticated quality that greyed-out tones, dusty rose, sage, and muted teal complement perfectly.`,
    'true-autumn': `The warmth in your ${hairDescriptor} hair and the earthy quality of your skin create an undeniable affinity for True Autumn. Burnt sienna, olive green, and warm chocolate reflect the natural depth and groundedness already written into your features.`,
    'dark-autumn': `Your ${contrastPhrase} and rich coloring mark you as Dark Autumn — one of the most dramatic seasonal types. Deep forest greens, dark espresso, and burnt sienna allow your natural intensity to shine; pale or cool colors simply disappear against your depth.`,
    'soft-autumn': `Warm and gently muted, your ${contrastPhrase} and ${eyeDescriptor} eyes embody the Soft Autumn essence. Tawny, warm, and wonderfully complex — the palette of dried botanicals and faded tapestry lets your natural warmth sing without overwhelming your softer edges.`,
    'true-winter': `Your ${contrastPhrase} and ${eyeDescriptor} eyes signal True Winter — high-contrast and commanding. Snow-white, true black, and vivid jewel tones are your domain; you have the kind of coloring that can carry pure black-and-white and look extraordinary in it.`,
    'dark-winter': `The depth and drama in your ${hairDescriptor} hair and ${eyeDescriptor} eyes make you unmistakably Dark Winter. Deep plum, midnight navy, and dark burgundy aren't just suggestions — they're necessities. Your intensity demands equally deep colors to feel authentically you.`,
    'bright-winter': `Your ${eyeDescriptor} eyes and ${hairDescriptor} hair possess extraordinary clarity and contrast. Bright Winter's cool undertones and vivid palette — electric blue, hot pink, vivid purple — match the saturation and precision already present in your natural coloring.`,
  }

  // Get the template for this season, fallback to generic
  const template = templates[season.toLowerCase().replace(/\s+/g, '-')] || getGenericTemplate(result)

  return template
}

/**
 * Format a feature value into a readable adjective.
 */
function formatFeature(value) {
  if (!value) return 'striking'

  const lower = value.toLowerCase()

  // Eye colors
  if (lower.includes('hazel')) return 'warm hazel'
  if (lower.includes('blue')) return 'cool blue'
  if (lower.includes('green')) return 'verdant green'
  if (lower.includes('brown')) return 'rich brown'
  if (lower.includes('amber')) return 'golden amber'
  if (lower.includes('gray') || lower.includes('grey')) return 'cool gray'

  // Hair colors
  if (lower.includes('auburn')) return 'auburn'
  if (lower.includes('brunette') || lower.includes('brown')) return 'rich brunette'
  if (lower.includes('blonde')) return 'golden blonde'
  if (lower.includes('black')) return 'deep black'
  if (lower.includes('red')) return 'fiery red'
  if (lower.includes('gray') || lower.includes('grey')) return 'silver'

  // Skin undertones
  if (lower.includes('warm')) return 'warm'
  if (lower.includes('cool')) return 'cool'
  if (lower.includes('neutral')) return 'balanced'

  return value
}

/**
 * Format contrast level into a descriptive phrase.
 */
function formatContrast(level) {
  if (!level) return 'natural presence'

  const lower = level.toLowerCase()

  if (lower.includes('high')) return 'high contrast'
  if (lower.includes('low')) return 'soft presence'
  if (lower.includes('medium')) return 'balanced presence'

  return lower.includes('clear') ? 'clarity' : 'presence'
}

/**
 * Generic template fallback if season not in templates.
 */
function getGenericTemplate(result) {
  const eyeDescriptor = formatFeature(result.eye_color)
  return `Your ${eyeDescriptor} eyes and ${result.skin_undertone} undertone find their perfect expression in the ${result.season} palette. These colors honor the natural harmony already present in your features.`
}
