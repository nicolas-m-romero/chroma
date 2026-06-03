import React, { forwardRef } from 'react'
import { getSeasonBySlug, seasonNameToSlug } from '../lib/seasons'

/**
 * The Chroma Card — a physical-feeling identity card.
 * Renders identically on screen and when exported via html2canvas.
 * Always renders on #F9F7F2 regardless of dark mode.
 * Includes user's captured photo alongside the season palette.
 */
const ChromaCard = forwardRef(function ChromaCard({ result }, ref) {
  const slug = seasonNameToSlug(result.season)
  const seasonData = getSeasonBySlug(slug)
  const palette = result.palette || seasonData?.palette || []
  const dominant = seasonData?.dominant || '#D4537E'
  const descriptor = seasonData?.descriptor || result.season

  // Get the captured photo from sessionStorage
  const capturePhoto = sessionStorage.getItem('chroma_capture')

  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div
      ref={ref}
      style={{
        width: 280,
        backgroundColor: '#F9F7F2',
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
        fontFamily: '"DM Sans", system-ui, sans-serif',
        userSelect: 'none',
      }}
    >
      {/* Top section: Photo (left) + Palette swatches (right) */}
      <div style={{ display: 'flex', height: 200 }}>
        {/* User's captured photo — left side */}
        {capturePhoto ? (
          <img
            src={capturePhoto}
            alt="Your portrait"
            style={{
              width: '50%',
              height: '100%',
              objectFit: 'cover',
              backgroundColor: '#E8E4DC',
            }}
          />
        ) : (
          <div style={{ width: '50%', backgroundColor: '#E8E4DC' }} />
        )}

        {/* Color palette swatches — right side, 3 colors × 2 rows */}
        <div style={{
          width: '50%',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        }}>
          {(palette.length === 6 ? palette : [...palette, ...Array(6)].slice(0, 6))
            .slice(0, 6)
            .map((color, i) => (
              <div key={i} style={{ backgroundColor: color || '#E8E4DC' }} />
            ))}
        </div>
      </div>

      {/* Card footer */}
      <div
        style={{
          padding: '16px 18px 14px',
          borderTop: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        {/* Season name */}
        <div
          style={{
            fontSize: 17,
            fontWeight: 600,
            color: dominant,
            letterSpacing: '-0.01em',
            marginBottom: 3,
            fontFamily: '"Cormorant Garamond", Georgia, serif',
          }}
        >
          {result.season}
        </div>

        {/* Descriptor */}
        <div
          style={{
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#9A9690',
            marginBottom: 14,
          }}
        >
          {descriptor}
        </div>

        {/* Brand + date */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#D4537E',
            }}
          >
            CHROMA
          </span>
          <span
            style={{
              fontSize: 8,
              letterSpacing: '0.08em',
              color: '#C0BCB4',
              textTransform: 'uppercase',
            }}
          >
            {today}
          </span>
        </div>
      </div>
    </div>
  )
})

export default ChromaCard
