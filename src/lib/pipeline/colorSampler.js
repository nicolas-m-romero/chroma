import { rgbToLab } from './colorSpace.js'

// MediaPipe FaceMesh landmark indices (478-point model with iris).
// Left/right are from the subject's perspective.
const IDX = {
  // Cheek patches — mid-cheek, away from nose shadow and lip edges
  leftCheek:  [116, 123, 147, 213, 50],
  rightCheek: [345, 352, 376, 433, 280],
  // Forehead — centre brow-line, above nose bridge
  forehead:   [10, 151, 9],
  // Iris centres (indices 468-477 are the iris landmarks)
  leftIris:   473,
  rightIris:  468,
  // Top of head (used to find hair region above the face)
  topHead:    10,
  // Chin (used to compute face height)
  chin:       152,
}

// Samples pixels in a filled circle and returns their average CIELAB value.
function sampleCircle(imageData, cx, cy, radius) {
  const { data, width, height } = imageData
  let L = 0, a = 0, b = 0, n = 0
  const r2 = radius * radius

  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy > r2) continue
      const px = Math.round(cx + dx)
      const py = Math.round(cy + dy)
      if (px < 0 || px >= width || py < 0 || py >= height) continue
      const i = (py * width + px) * 4
      const lab = rgbToLab(data[i], data[i + 1], data[i + 2])
      L += lab[0]; a += lab[1]; b += lab[2]; n++
    }
  }

  return n === 0 ? [50, 0, 0] : [L / n, a / n, b / n]
}

// Converts normalised landmark coordinates to pixel coordinates and averages
// the positions of a list of landmark indices.
function landmarkPx(landmarks, indices, W, H) {
  const list = Array.isArray(indices) ? indices : [indices]
  let sx = 0, sy = 0
  for (const i of list) { sx += landmarks[i].x * W; sy += landmarks[i].y * H }
  return [sx / list.length, sy / list.length]
}

// Extracts average CIELAB colour for three key feature regions.
// Returns { skinLab, eyeLab, hairLab }.
export function sampleFeatureColors(imageData, landmarks, W, H) {
  const [topX, topY] = landmarkPx(landmarks, IDX.topHead, W, H)
  const [, chinY]    = landmarkPx(landmarks, IDX.chin,    W, H)
  const faceH        = chinY - topY

  // Scale sample radii to face size so the pipeline adapts to distance from camera.
  const skinR = Math.max(8,  Math.round(faceH * 0.07))
  const irisR = Math.max(3,  Math.round(faceH * 0.025))
  const hairR = Math.max(8,  Math.round(faceH * 0.06))

  // --- Skin (average of left cheek + right cheek + forehead) ---
  const [lcx, lcy] = landmarkPx(landmarks, IDX.leftCheek,  W, H)
  const [rcx, rcy] = landmarkPx(landmarks, IDX.rightCheek, W, H)
  const [fcx, fcy] = landmarkPx(landmarks, IDX.forehead,   W, H)

  const lcLab  = sampleCircle(imageData, lcx, lcy, skinR)
  const rcLab  = sampleCircle(imageData, rcx, rcy, skinR)
  const fhLab  = sampleCircle(imageData, fcx, fcy, skinR)
  const skinLab = [
    (lcLab[0] + rcLab[0] + fhLab[0]) / 3,
    (lcLab[1] + rcLab[1] + fhLab[1]) / 3,
    (lcLab[2] + rcLab[2] + fhLab[2]) / 3,
  ]

  // --- Eyes (iris landmarks are indices 468-477) ---
  let eyeLab = [40, 5, 10] // fallback: generic brown
  if (landmarks.length > 477) {
    const [lix, liy] = landmarkPx(landmarks, IDX.leftIris,  W, H)
    const [rix, riy] = landmarkPx(landmarks, IDX.rightIris, W, H)
    const leLab = sampleCircle(imageData, lix, liy, irisR)
    const reLab = sampleCircle(imageData, rix, riy, irisR)
    eyeLab = [
      (leLab[0] + reLab[0]) / 2,
      (leLab[1] + reLab[1]) / 2,
      (leLab[2] + reLab[2]) / 2,
    ]
  }

  // --- Hair (sample above the topmost face landmark) ---
  // Offset upward by ~18 % of face height to land in hair rather than forehead.
  const hairY  = topY - faceH * 0.18
  const hairLab = sampleCircle(imageData, topX, Math.max(hairR, hairY), hairR)

  return { skinLab, eyeLab, hairLab }
}
