import React, { useRef, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import html2canvas from 'html2canvas'
import ChromaCard from '../components/ChromaCard'
import { getSeasonBySlug, seasonNameToSlug } from '../lib/seasons'
import { generatePersonalizedDescription } from '../lib/personalization'

export default function Reveal() {
  const navigate = useNavigate()
  const cardRef = useRef(null)
  const [exporting, setExporting] = useState(false)

  const resultJson = sessionStorage.getItem('chroma_result')
  const result = resultJson ? JSON.parse(resultJson) : null

  if (!result) {
    navigate('/')
    return null
  }

  const slug = seasonNameToSlug(result.season)
  const seasonData = getSeasonBySlug(slug)
  const palette = result.palette || seasonData?.palette || []
  const keywords = result.keywords || seasonData?.keywords || []
  const dominant = seasonData?.dominant || '#D4537E'
  
  // Generate personalized description based on user's features
  const personalizedDescription = useMemo(() => 
    generatePersonalizedDescription(result), 
    [result]
  )

  async function handleDownload() {
    if (!cardRef.current || exporting) return
    setExporting(true)
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#F9F7F2',
      })
      const url = canvas.toDataURL('image/png')
      const a = document.createElement('a')
      a.href = url
      a.download = `chroma-${slug}.png`
      a.click()
    } catch (e) {
      console.error('Export failed', e)
    } finally {
      setExporting(false)
    }
  }

  async function handleShare() {
    const text = `I just discovered my color season: ${result.season} ✨ Find yours at chroma.app`
    if (navigator.share) {
      await navigator.share({ text })
    } else {
      await navigator.clipboard.writeText(text)
      alert('Copied to clipboard!')
    }
  }

  function handleRegenerate() {
    sessionStorage.removeItem('chroma_result')
    navigate('/capture')
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Step indicator */}
        <p className="label mb-12 text-center" style={{ color: 'var(--text-subtle)' }}>
          Step 3 of 3 · Your result
        </p>

        {/* Two-column layout */}
        <div className="flex flex-col md:flex-row items-start gap-12 justify-center">
          {/* Left — card */}
          <div className="flex flex-col items-center gap-6 flex-shrink-0">
            <ChromaCard ref={cardRef} result={result} />

            {/* Action icon buttons */}
            <div className="flex gap-3">
              {[
                { label: 'Redo', icon: '↺', action: handleRegenerate },
                { label: 'Save', icon: '↓', action: handleDownload, loading: exporting },
                { label: 'Share', icon: '↗', action: handleShare },
              ].map(({ label, icon, action, loading }) => (
                <button
                  key={label}
                  onClick={action}
                  disabled={loading}
                  title={label}
                  className="flex items-center justify-center transition-opacity hover:opacity-70"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '0.5px solid var(--border-strong)',
                    color: 'var(--text-muted)',
                    fontSize: 15,
                    flexShrink: 0,
                    opacity: loading ? 0.4 : 1,
                    cursor: loading ? 'wait' : 'pointer',
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Right — result text */}
          <div className="flex-1 max-w-sm">
            {/* Season headline */}
            <h2
              className="font-display mb-2"
              style={{
                fontSize: 36,
                fontWeight: 400,
                lineHeight: 1.1,
                color: dominant,
              }}
            >
              {result.season}
            </h2>

            <p className="label mb-6" style={{ color: 'var(--text-subtle)' }}>
              {seasonData?.descriptor}
            </p>

            {/* Prose description */}
            <p
              className="leading-relaxed mb-8"
              style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}
            >
              {personalizedDescription}
            </p>

            {/* Palette dots */}
            <div className="flex gap-2 mb-6">
              {palette.map((color, i) => (
                <div
                  key={i}
                  title={color}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    backgroundColor: color,
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>

            {/* Keywords */}
            <div className="flex flex-wrap gap-2 mb-10">
              {keywords.map((kw) => (
                <span
                  key={kw}
                  style={{
                    fontSize: 9,
                    fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    border: '1px solid var(--border)',
                    borderRadius: 100,
                    color: 'var(--text-muted)',
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>

            {/* Feature readout */}
            <div
              className="flex flex-col gap-2 mb-10 p-4"
              style={{
                border: '1px solid var(--border)',
                borderRadius: 4,
                fontSize: 12,
              }}
            >
              {[
                ['Skin undertone', result.skin_undertone],
                ['Eye colour', result.eye_color],
                ['Hair colour', result.hair_color],
                ['Contrast', result.contrast_level],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <span style={{ color: 'var(--text-subtle)', textTransform: 'uppercase', fontSize: 9, letterSpacing: '0.12em', fontWeight: 500, alignSelf: 'center' }}>
                    {label}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Phase 2 CTAs */}
            <div className="flex gap-3">
              <button
                disabled
                className="label px-5 py-3 flex-1 opacity-40 cursor-not-allowed"
                style={{ border: '1px solid var(--border)', borderRadius: 2 }}
              >
                Explore season ↗
              </button>
              <button
                disabled
                className="label px-5 py-3 flex-1 opacity-40 cursor-not-allowed"
                style={{ border: '1px solid var(--border)', borderRadius: 2 }}
              >
                Shop palette ↗
              </button>
            </div>
            <p style={{ fontSize: 10, color: 'var(--text-subtle)', marginTop: 8, letterSpacing: '0.08em' }}>
              Season community & shopping — coming soon
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
