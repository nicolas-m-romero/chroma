import { useEffect, useRef, useState, useCallback } from 'react'
import { analyseLighting } from '../lib/lighting'

/**
 * Manages camera stream, lighting detection, and frame capture.
 */
export function useCamera() {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const lightingIntervalRef = useRef(null)

  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [lighting, setLighting] = useState(null) // 'good' | 'too-dim' | 'too-bright' | null

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play().catch((e) => {
          if (e.name !== 'AbortError') throw e
        })
        setReady(true)

        // Start lighting detection loop
        lightingIntervalRef.current = setInterval(() => {
          if (videoRef.current) {
            const result = analyseLighting(videoRef.current)
            setLighting(result)
          }
        }, 800)
      }
    } catch (err) {
      if (err.name === 'NotAllowedError') {
        setError('Camera permission denied. Please allow camera access and refresh.')
      } else if (err.name === 'NotFoundError') {
        setError('No camera found on this device.')
      } else {
        setError('Could not start camera. Please try again.')
      }
    }
  }, [])

  const stopCamera = useCallback(() => {
    clearInterval(lightingIntervalRef.current)
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setReady(false)
    setLighting(null)
  }, [])

  /**
   * Captures a single high-quality frame from the video feed.
   * Returns a JPEG data URL.
   */
  const captureFrame = useCallback(() => {
    if (!videoRef.current) return null
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    // Mirror the image (front camera is mirrored in the feed)
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(video, 0, 0)
    return canvas.toDataURL('image/jpeg', 0.92)
  }, [])

  useEffect(() => {
    return () => stopCamera()
  }, [stopCamera])

  return { videoRef, ready, error, lighting, startCamera, stopCamera, captureFrame }
}
