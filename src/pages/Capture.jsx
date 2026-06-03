import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCamera } from '../hooks/useCamera'
import { LIGHTING_COPY, LIGHTING_COLORS } from '../lib/lighting'

export default function Capture() {
  const navigate = useNavigate()
  const { videoRef, ready, error, lighting, startCamera, stopCamera, captureFrame } = useCamera()
  const fileInputRef = useRef(null)
  const [captured, setCaptured] = useState(null) // preview data URL

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [startCamera, stopCamera])

  function handleCapture() {
    const frame = captureFrame()
    if (!frame) return
    setCaptured(frame)
  }

  function handleRetake() {
    setCaptured(null)
  }

  function handleConfirm() {
    if (!captured) return
    sessionStorage.setItem('chroma_capture', captured)
    navigate('/processing')
  }

  function handleUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setCaptured(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  const canCapture = ready && lighting === 'good'
  const lightingColor = lighting ? LIGHTING_COLORS[lighting] : 'var(--text-subtle)'
  const lightingText = lighting ? LIGHTING_COPY[lighting] : 'Checking light…'

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Back */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 label opacity-50 hover:opacity-100 transition-opacity"
        style={{ color: 'var(--text-muted)' }}
      >
        ← Back
      </button>

      {/* Step indicator */}
      <p className="label mb-8" style={{ color: 'var(--text-subtle)' }}>
        Step 1 of 3 · Capture
      </p>

      {/* Viewfinder / preview */}
      <div className="relative mb-6" style={{ width: 320, height: 400 }}>
        {/* Corner bracket overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{ border: '1px solid transparent' }}
        >
          {/* TL */}
          <div className="absolute top-0 left-0 w-8 h-8" style={{ borderTop: '2px solid #D4537E', borderLeft: '2px solid #D4537E' }} />
          {/* TR */}
          <div className="absolute top-0 right-0 w-8 h-8" style={{ borderTop: '2px solid #D4537E', borderRight: '2px solid #D4537E' }} />
          {/* BL */}
          <div className="absolute bottom-0 left-0 w-8 h-8" style={{ borderBottom: '2px solid #D4537E', borderLeft: '2px solid #D4537E' }} />
          {/* BR */}
          <div className="absolute bottom-0 right-0 w-8 h-8" style={{ borderBottom: '2px solid #D4537E', borderRight: '2px solid #D4537E' }} />
        </div>

        {captured ? (
          <img
            src={captured}
            alt="Captured"
            className="w-full h-full object-cover"
            style={{ borderRadius: 2 }}
          />
        ) : (
          <>
            {error ? (
              <div
                className="w-full h-full flex items-center justify-center text-center p-6"
                style={{ background: 'var(--bg-secondary)', borderRadius: 2, color: 'var(--text-muted)', fontSize: 13 }}
              >
                {error}
              </div>
            ) : (
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                style={{ borderRadius: 2, transform: 'scaleX(-1)' }}
                playsInline
                muted
              />
            )}
          </>
        )}

        {/* Lighting bar */}
        {!captured && (
          <div
            className="absolute bottom-0 left-0 right-0 px-3 py-2 flex items-center gap-2"
            style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', borderBottomLeftRadius: 2, borderBottomRightRadius: 2 }}
          >
            <div
              className="rounded-full flex-shrink-0"
              style={{ width: 6, height: 6, backgroundColor: lightingColor }}
            />
            <span style={{ fontSize: 10, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {lightingText}
            </span>
          </div>
        )}
      </div>

      {/* Tips */}
      {!captured && (
        <div className="flex gap-6 mb-8" style={{ color: 'var(--text-subtle)', fontSize: 11, letterSpacing: '0.1em' }}>
          {['Natural light', 'No filters', 'Neutral top'].map((tip) => (
            <span key={tip} style={{ textTransform: 'uppercase' }}>{tip}</span>
          ))}
        </div>
      )}

      {/* Actions */}
      {captured ? (
        <div className="flex gap-4">
          <button
            onClick={handleRetake}
            className="label px-6 py-3 hover:opacity-70 transition-opacity"
            style={{
              border: '1px solid var(--border)',
              borderRadius: 2,
              color: 'var(--text-muted)',
            }}
          >
            Retake
          </button>
          <button
            onClick={handleConfirm}
            className="label px-8 py-3 hover:opacity-80 transition-opacity"
            style={{
              backgroundColor: '#D4537E',
              color: '#fff',
              borderRadius: 2,
              letterSpacing: '0.16em',
            }}
          >
            Analyse →
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleCapture}
            disabled={!canCapture && !error}
            className="transition-opacity"
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              border: '2px solid #D4537E',
              backgroundColor: canCapture ? '#D4537E' : 'transparent',
              opacity: canCapture || error ? 1 : 0.35,
              cursor: canCapture || error ? 'pointer' : 'not-allowed',
              transition: 'background-color 0.2s, opacity 0.2s',
            }}
            aria-label="Capture photo"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="label hover:opacity-70 transition-opacity"
            style={{ color: 'var(--text-subtle)' }}
          >
            Upload a photo instead
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
        </div>
      )}
    </div>
  )
}
