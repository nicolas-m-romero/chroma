import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { preloadLandmarker } from '../lib/pipeline/faceLandmarker'

const SEASON_SWATCHES = [
  '#F4C97A', '#E8863A', '#FF5F3B', '#C4D4E4',
  '#7A9BB8', '#D4923A', '#B8622A', '#2A1A3A',
  '#1A2A4A', '#0A2A8C', '#B89068', '#A89CC4',
]

export default function Landing({ darkMode, setDarkMode }) {
  const navigate = useNavigate()

  useEffect(() => { preloadLandmarker() }, [])

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <span
          className="font-display text-2xl font-semibold tracking-widest"
          style={{ color: '#D4537E', letterSpacing: '0.25em' }}
        >
          CHROMA
        </span>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="label opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Toggle dark mode"
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-20">
        {/* Swatch strip */}
        <div className="flex gap-1 mb-16">
          {SEASON_SWATCHES.map((color, i) => (
            <div
              key={i}
              className="rounded-full"
              style={{
                width: 10,
                height: 10,
                backgroundColor: color,
                opacity: 0.85,
              }}
            />
          ))}
        </div>

        {/* Headline */}
        <h1
          className="font-display text-center leading-tight mb-6"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 400 }}
        >
          Discover your
          <br />
          <em style={{ color: '#D4537E', fontStyle: 'italic' }}>color season</em>
        </h1>

        <p
          className="text-center max-w-md mb-12 leading-relaxed"
          style={{ color: 'var(--text-muted)', fontSize: 14 }}
        >
          A 60-second AI analysis identifies your undertone, contrast,
          and the precise season palette that makes you look most alive.
        </p>

        {/* CTA */}
        <button
          onClick={() => navigate('/capture')}
          className="bracket-frame px-10 py-4 transition-opacity hover:opacity-80 active:opacity-60"
          style={{
            border: '1px solid var(--border-strong)',
            borderRadius: 2,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          Begin analysis
        </button>

        {/* Steps */}
        <div
          className="flex gap-12 mt-20"
          style={{ color: 'var(--text-subtle)', fontSize: 11 }}
        >
          {['01 · Capture', '02 · Analyse', '03 · Reveal'].map((s) => (
            <span key={s} style={{ letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              {s}
            </span>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-5" style={{ color: 'var(--text-subtle)', fontSize: 11, letterSpacing: '0.1em' }}>
        <span>© {new Date().getFullYear()} Chroma</span>
      </footer>
    </div>
  )
}
