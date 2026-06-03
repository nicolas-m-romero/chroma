import { detectFace }       from './pipeline/faceLandmarker.js'
import { sampleFeatureColors } from './pipeline/colorSampler.js'
import {
  classifySeason,
  describeUndertone,
  describeContrast,
  describeHairColor,
  describeEyeColor,
} from './pipeline/seasonClassifier.js'
import { SEASONS } from './seasons.js'

// Runs the full local colour-season pipeline on a JPEG/PNG data URL.
// Returns the same schema the rest of the app expects:
//   { skin_undertone, eye_color, hair_color, contrast_level,
//     season, season_description, palette, keywords }
export async function analyseColorSeason(imageDataUrl) {
  // 1. Detect the 478 face landmarks with MediaPipe FaceLandmarker.
  const { landmarks, img, width, height } = await detectFace(imageDataUrl)

  // 2. Rasterise the image onto a canvas so we can read pixel data.
  const canvas = document.createElement('canvas')
  canvas.width  = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0)
  const imageData = ctx.getImageData(0, 0, width, height)

  // 3. Sample average CIELAB colour for skin, eyes, and hair.
  const { skinLab, eyeLab, hairLab } = sampleFeatureColors(imageData, landmarks, width, height)

  // 4. Classify into one of the 12 seasons and compute supporting metrics.
  const { slug, warmth, contrast } = classifySeason(skinLab, eyeLab, hairLab)
  const season = SEASONS[slug]

  return {
    skin_undertone:     describeUndertone(warmth),
    eye_color:          describeEyeColor(eyeLab),
    hair_color:         describeHairColor(hairLab),
    contrast_level:     describeContrast(contrast),
    season:             season.name,
    season_description: season.description,
    palette:            season.palette,
    keywords:           season.keywords,
  }
}
