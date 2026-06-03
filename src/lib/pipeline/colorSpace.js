// Standard sRGB → CIELAB conversion using the D65 illuminant reference white.
// LAB axes:
//   L*  0–100  lightness
//   a*  negative=green, positive=red/magenta
//   b*  negative=blue,  positive=yellow

function linearize(c) {
  const n = c / 255
  return n > 0.04045 ? ((n + 0.055) / 1.055) ** 2.4 : n / 12.92
}

function labF(t) {
  return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116
}

export function rgbToLab(r, g, b) {
  const rl = linearize(r)
  const gl = linearize(g)
  const bl = linearize(b)

  // XYZ (D65)
  const x = (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) / 0.95047
  const y = (rl * 0.2126729 + gl * 0.7151522 + bl * 0.0721750) / 1.00000
  const z = (rl * 0.0193339 + gl * 0.1191920 + bl * 0.9503041) / 1.08883

  const L = 116 * labF(y) - 16
  const a = 500 * (labF(x) - labF(y))
  const bStar = 200 * (labF(y) - labF(z))

  return [L, a, bStar]
}

export function chroma(a, b) {
  return Math.sqrt(a * a + b * b)
}

// Hue angle on the a-b plane, 0–360°
export function labHue(a, b) {
  return (Math.atan2(b, a) * 180 / Math.PI + 360) % 360
}
