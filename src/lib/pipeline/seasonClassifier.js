import { chroma, labHue } from './colorSpace.js'

// Classification thresholds — these can be tuned empirically as more real
// images are tested.  All LAB values refer to the averaged skin sample.
const T = {
  // b* − a*  >  WARM  →  warm undertone  (more yellow than red-pink)
  WARM:          2,
  // Skin L*  >  LIGHT →  light depth
  LIGHT:         68,
  // Skin L*  <  DEEP  →  deep depth
  DEEP:          52,
  // Skin chroma  >  VIVID  →  vivid / very saturated
  VIVID:         22,
  // Skin chroma  <  MUTED  →  muted / greyed
  MUTED:         14,
  // |skinL − hairL|  >  HIGH  →  high contrast
  HIGH_CONTRAST: 35,
  // |skinL − hairL|  <  LOW   →  low contrast
  LOW_CONTRAST:  15,
}

// ── Season slug decision tree ─────────────────────────────────────────────
// Axes: undertone (warm/cool), depth (light/medium/deep), chroma (vivid/clear/muted),
//       and feature contrast (high/low).
function pickSlug({ isWarm, isLight, isDark, isVivid, isMuted, isHighContrast, isLowContrast }) {
  if (isWarm) {
    // Spring (warm + clear/vivid)  vs  Autumn (warm + muted)
    if (isVivid)                              return 'bright-spring'
    if (isLight)                              return 'light-spring'
    if (isMuted) {
      if (isDark)                             return 'dark-autumn'
      if (isLowContrast)                      return 'soft-autumn'
                                              return 'true-autumn'
    }
                                              return 'true-spring'
  } else {
    // Winter (cool + clear/vivid)  vs  Summer (cool + muted)
    if (isVivid)                              return 'bright-winter'
    if (isDark || isHighContrast) {
      // Distinguish true-winter from dark-winter by depth + contrast together
      return (isDark && isHighContrast)       ? 'dark-winter' : 'true-winter'
    }
    if (isLight)                              return 'light-summer'
    if (isMuted) {
      return isLowContrast                    ? 'soft-summer' : 'true-summer'
    }
    // Cool, clear, medium depth → classic True Winter
                                              return 'true-winter'
  }
}

// Returns the season slug plus computed metrics for use in the result schema.
export function classifySeason(skinLab, eyeLab, hairLab) {
  const [skinL, skinA, skinB] = skinLab
  const [hairL]                = hairLab

  const warmthScore  = skinB - skinA
  const skinChroma   = chroma(skinA, skinB)
  const contrast     = Math.abs(skinL - hairL)

  const flags = {
    isWarm:         warmthScore  >  T.WARM,
    isLight:        skinL        >  T.LIGHT,
    isDark:         skinL        <  T.DEEP,
    isVivid:        skinChroma   >  T.VIVID,
    isMuted:        skinChroma   <  T.MUTED,
    isHighContrast: contrast     >  T.HIGH_CONTRAST,
    isLowContrast:  contrast     <  T.LOW_CONTRAST,
  }

  return {
    slug:      pickSlug(flags),
    warmth:    warmthScore,
    skinChroma,
    contrast,
    ...flags,
  }
}

// ── Human-readable descriptions ───────────────────────────────────────────

export function describeUndertone(warmth) {
  if (warmth >  5) return 'warm'
  if (warmth < -2) return 'cool'
  return 'neutral'
}

export function describeContrast(contrast) {
  if (contrast > T.HIGH_CONTRAST) return 'high'
  if (contrast < T.LOW_CONTRAST)  return 'low'
  return 'medium'
}

export function describeHairColor(hairLab) {
  const [L] = hairLab
  if (L > 80) return 'platinum blonde'
  if (L > 72) return 'light blonde'
  if (L > 63) return 'dark blonde'
  if (L > 54) return 'medium brown'
  if (L > 44) return 'dark brown'
  if (L > 34) return 'very dark brown'
  return 'black'
}

export function describeEyeColor(eyeLab) {
  const [L, a, b] = eyeLab
  const c = chroma(a, b)
  const h = labHue(a, b)

  // Low chroma or very dark → brown family
  if (c < 8 || L < 32)            return 'dark brown'
  if (c < 14 && L < 52)           return 'brown'
  if (c < 14)                      return 'hazel'

  // Use hue angle for coloured irises
  if (h > 180 && h < 265)          return 'blue'
  if (h >= 100 && h <= 180)        return 'green'
  if (h >= 265 && h < 310)         return 'grey-blue'
  if (h >= 60  && h < 100)         return 'hazel-green'
  return 'hazel'
}
