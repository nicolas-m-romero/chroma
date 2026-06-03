import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'

// Singleton — shared across the app so the model is only downloaded once.
let _landmarker = null
let _initPromise = null

async function init() {
  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm'
  )
  _landmarker = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
      delegate: 'GPU',
    },
    runningMode: 'IMAGE',
    numFaces: 1,
    outputFaceBlendshapes: false,
    outputFacialTransformationMatrixes: false,
  })
  return _landmarker
}

// Call early (e.g. from Capture) to warm up the model download in the background.
export function preloadLandmarker() {
  if (!_initPromise) _initPromise = init()
}

async function getLandmarker() {
  if (_landmarker) return _landmarker
  if (!_initPromise) _initPromise = init()
  return _initPromise
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Failed to load captured image.'))
    img.src = src
  })
}

// Detects face landmarks in a data-URL image.
// Returns { landmarks, img, width, height }.
// Throws if no face is found.
export async function detectFace(imageDataUrl) {
  const [landmarker, img] = await Promise.all([getLandmarker(), loadImage(imageDataUrl)])

  const result = landmarker.detect(img)
  const landmarks = result.faceLandmarks?.[0]

  if (!landmarks || landmarks.length === 0) {
    throw new Error(
      'No face detected. Please ensure your face is clearly visible, well-lit, and centred in the frame.'
    )
  }

  return { landmarks, img, width: img.naturalWidth, height: img.naturalHeight }
}
