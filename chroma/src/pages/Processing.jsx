import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { analyseColorSeason } from '../lib/analysis'
import { getSeasonBySlug, seasonNameToSlug } from '../lib/seasons'

const STEPS = [
  { key: 'skin_undertone', label: 'Skin undertone' },
  { key: 'eye_color', label: 'Eye colour' },
  { key: 'hair_color', label: 'Hair colour' },
  { key: 'contrast_level', label: 'Contrast level' },
]

// Simulated reveal timing (ms delay per step for UX feel)
const STEP_DELAYS = [800, 1800, 2800, 3800]

export default function Processing() {
  const navigate = useNavigate()
  const [imageUrl] = useState(() => sessionStorage.getItem('chroma_capture'))
  const [stepValues, setStepValues] = useState({})
  const [activeStep, setActiveStep] = useState(0)
  const [paletteColors, setPaletteColors] = useState([])
  const [error, setError] = useState(null)
  const analysisRef = useRef(null)

  useEffect(() => {
    if (!imageUrl) {
      navigate('/capture')
      return
    }

    let cancelled = false

    async function run() {
      try {
        // Kick off API call immediately
        const promise = analyseColorSeason(imageUrl)

        // Animate steps while waiting
        for (let i = 0; i < STEPS.length; i++) {
          setActiveStep(i)
          await delay(STEP_DELAYS[i])
        }

        // Await analysis result
        const result = await promise
        if (cancelled) return

        analysisRef.current = result

        // Populate step values
        const values = {}
        STEPS.forEach(({ key }) => { values[key] = result[key] })
        setStepValues(values)
        setActiveStep(STEPS.length) // all done

        // Reveal palette progressively
        const palette = result.palette || getSeasonBySlug(seasonNameToSlug(result.season))?.palette || []
        for (let i = 0; i < palette.length; i++) {
          await delay(180)
          if (cancelled) return
          setPaletteColors((prev) => [...prev, palette[i]])
        }

        await delay(600)
        if (cancelled) return

        // Store result and navigate
        sessionStorage.setItem('chroma_result', JSON.stringify(result))
        navigate('/reveal')
      } catch (err) {
        if (!cancelled) setError(err.message)
      }
    }

    run()
    return () => { cancelled = true }
  }, [imageUrl, navigate])

  if (!imageUrl) return null

  if (error) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6 px-8"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        <p style={{ color: '#A32D2D', fontSize: 14, textAlign: 'center', maxWidth: 320 }}>
          {error}
        </p>
        <button
          onClick={() => navigate('/capture')}
          className="label px-6 py-3 hover:opacity-70 transition-opacity"
          style={{ border: '1px solid var(--border)', borderRadius: 2, color: 'var(--text-muted)' }}
        >
          Try again
        </button>
      </div>
    )
  }

  const progress = Math.min((Object.keys(stepValues).length / STEPS.length) * 100, 100)

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-8 gap-10"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <p className="label" style={{ color: 'var(--text-subtle)' }}>Step 2 of 3 · Analysing</p>

      {/* Captured image with scan line */}
      <div
        className="relative overflow-hidden"
        style={{ width: 180, height: 220, borderRadius: 2, flexShrink: 0 }}
      >
        <img
          src={imageUrl}
          alt="Analysing"
          className="w-full h-full object-cover"
        />
        {/* Scan line */}
        <div
          className="absolute left-0 right-0 scan-line"
          style={{
            height: 2,
            background: 'linear-gradient(90deg, transparent, #D4537E, transparent)',
            boxShadow: '0 0 12px #D4537E',
            position: 'absolute',
          }}
        />
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-5 h-5" style={{ borderTop: '2px solid #D4537E', borderLeft: '2px solid #D4537E' }} />
        <div className="absolute top-0 right-0 w-5 h-5" style={{ borderTop: '2px solid #D4537E', borderRight: '2px solid #D4537E' }} />
        <div className="absolute bottom-0 left-0 w-5 h-5" style={{ borderBottom: '2px solid #D4537E', borderLeft: '2px solid #D4537E' }} />
        <div className="absolute bottom-0 right-0 w-5 h-5" style={{ borderBottom: '2px solid #D4537E', borderRight: '2px solid #D4537E' }} />
      </div>

      {/* Analysis steps */}
      <div className="w-full max-w-xs flex flex-col gap-3">
        {STEPS.map(({ key, label }, i) => {
          const isDone = key in stepValues
          const isActive = i === activeStep && !isDone
          const value = stepValues[key]

          return (
            <div key={key} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {/* Status dot */}
                <div
                  className={isActive ? 'pulse-dot' : ''}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    flexShrink: 0,
                    backgroundColor: isDone
                      ? '#639922'
                      : isActive
                      ? '#D4537E'
                      : 'var(--border-strong)',
                    transition: 'background-color 0.3s',
                  }}
                />
                <span
                  className="label"
                  style={{
                    color: isDone || isActive ? 'var(--text)' : 'var(--text-subtle)',
                    transition: 'color 0.3s',
                  }}
                >
                  {label}
                </span>
              </div>

              {isDone && (
                <span
                  className="fade-up"
                  style={{
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    textAlign: 'right',
                    maxWidth: 140,
                  }}
                >
                  {value}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Palette preview */}
      {paletteColors.length > 0 && (
        <div className="flex gap-2">
          {paletteColors.map((color, i) => (
            <div
              key={i}
              className="swatch-reveal rounded-full"
              style={{ width: 20, height: 20, backgroundColor: color, animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      )}

      {/* Progress bar */}
      <div
        className="w-full max-w-xs"
        style={{ height: 1, backgroundColor: 'var(--border)' }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: '#D4537E',
            transition: 'width 0.6s ease',
          }}
        />
      </div>
    </div>
  )
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
