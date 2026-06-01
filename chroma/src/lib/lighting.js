/**
 * Analyses a video frame for lighting quality.
 * Returns 'good' | 'too-dim' | 'too-bright'
 *
 * Thresholds (0–255 luminance scale):
 *   too-dim:    avg < 60
 *   good:       60 ≤ avg ≤ 200
 *   too-bright: avg > 200
 */

export function analyseLighting(videoElement) {
  const canvas = document.createElement('canvas')
  const size = 100 // sample at 100×100 for performance
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.drawImage(videoElement, 0, 0, size, size)
  const { data } = ctx.getImageData(0, 0, size, size)

  let totalLuminance = 0
  const pixelCount = size * size

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    // Perceptual luminance weights (ITU-R BT.601)
    totalLuminance += 0.299 * r + 0.587 * g + 0.114 * b
  }

  const avg = totalLuminance / pixelCount

  if (avg < 60) return 'too-dim'
  if (avg > 200) return 'too-bright'
  return 'good'
}

export const LIGHTING_COPY = {
  'good': 'Lighting looks great',
  'too-dim': 'Too dark — move toward a light source',
  'too-bright': 'Too bright — step back from direct light',
}

export const LIGHTING_COLORS = {
  'good': '#639922',
  'too-dim': '#BA7517',
  'too-bright': '#BA7517',
}
