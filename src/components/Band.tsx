import { useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { SpectrumBand } from '../types/spectrum'
import { serviceColor, serviceShortName } from '../types/spectrum'
import { formatFrequency, logScaleLeft, logScaleWidth } from '../utils/frequency'

const ROW_HEIGHT = 72  // px — total height of one decade row's segment area

interface BandProps {
  band: SpectrumBand
  rowMin: number
  rowMax: number
  selected: boolean
  dimmed: boolean
  reviewMode: boolean
  onClick: (band: SpectrumBand) => void
}

export default function Band({
  band, rowMin, rowMax, selected, dimmed, reviewMode, onClick,
}: BandProps) {
  const [hovered, setHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)

  const left = logScaleLeft(band.freq_lower_hz, rowMin, rowMax)
  const width = logScaleWidth(band.freq_lower_hz, band.freq_upper_hz, rowMin, rowMax)
  const isTiny = width < 0.15

  const strips = band.strips
  const stripHeight = ROW_HEIGHT / strips.length

  function handleMouseMove(e: React.MouseEvent) {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    left: isTiny ? undefined : `${left}%`,
    width: isTiny ? '1px' : `${width}%`,
    top: 0,
    height: ROW_HEIGHT,
    opacity: dimmed ? 0.15 : 1,
    cursor: 'pointer',
    outline: selected ? '2px solid var(--color-signal-orange)' : 'none',
    outlineOffset: selected ? '-1px' : undefined,
    zIndex: selected ? 3 : hovered ? 2 : 1,
    transition: 'opacity 0.12s',
    // position isTiny bands by percentage still
    ...(isTiny ? { left: `${left}%`, transform: 'translateX(-50%)' } : {}),
  }

  return (
    <div
      ref={ref}
      style={containerStyle}
      role="button"
      tabIndex={0}
      aria-label={`${band.label}: ${formatFrequency(band.freq_lower_hz)} to ${formatFrequency(band.freq_upper_hz)}`}
      aria-pressed={selected}
      onClick={() => onClick(band)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick(band) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Vertical stack of service strips */}
      {strips.map((strip, i) => {
        const color = serviceColor(strip.service)
        const isNotAllocated = strip.service === 'NOT ALLOCATED'

        return (
          <div
            key={strip.service}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: i * stripHeight,
              height: stripHeight,
              backgroundColor: color,
              filter: hovered && !dimmed ? 'brightness(1.25)' : 'none',
              transition: 'filter 0.08s',
              // Subtle border between strips
              borderBottom: i < strips.length - 1
                ? '1px solid rgba(0,0,0,0.3)'
                : 'none',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {/* Label inside strip if wide enough */}
            {!isTiny && !isNotAllocated && width > 2 && stripHeight >= 9 && (
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: Math.max(6, Math.min(9, stripHeight - 3)),
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: 'rgba(255,255,255,0.75)',
                paddingLeft: 3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                pointerEvents: 'none',
                userSelect: 'none',
                lineHeight: 1,
              }}>
                {serviceShortName(strip.service)}
              </span>
            )}
          </div>
        )
      })}

      {/* Review mode dot */}
      {reviewMode && !band.verified && (
        <div style={{
          position: 'absolute',
          top: 2,
          right: 2,
          width: 4,
          height: 4,
          borderRadius: '50%',
          backgroundColor: 'var(--color-vacuum-tube-amber)',
          zIndex: 10,
          pointerEvents: 'none',
        }} />
      )}

      {/* Hover tooltip — portalled to body so it escapes all stacking contexts */}
      {hovered && !dimmed && createPortal(
        <div style={{
          position: 'fixed',
          left: Math.min(Math.max(mousePos.x, 130), window.innerWidth - 130),
          top: mousePos.y > 260 ? mousePos.y - 12 : mousePos.y + 28,
          transform: mousePos.y > 260 ? 'translate(-50%, -100%)' : 'translate(-50%, 0)',
          backgroundColor: '#111118',
          border: '1px solid var(--color-signal-orange)',
          padding: '6px 10px',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '10px',
          color: 'var(--color-lunar-white)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 9999,
          maxWidth: 260,
        }}>
          <div style={{ color: 'var(--color-chrome-yellow)', marginBottom: 3 }}>
            {formatFrequency(band.freq_lower_hz)} – {formatFrequency(band.freq_upper_hz)}
          </div>
          {strips.every(s => s.service === 'NOT ALLOCATED') ? (
            <div style={{ color: 'rgba(245,242,236,0.5)', fontStyle: 'italic' }}>
              NOT ALLOCATED
            </div>
          ) : (
            strips.filter(s => s.service !== 'NOT ALLOCATED').map((s) => (
              <div key={s.service} style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 1 }}>
                <div style={{
                  width: 8, height: 8, flexShrink: 0,
                  backgroundColor: serviceColor(s.service),
                }} />
                <span style={{ color: 'rgba(245,242,236,0.85)' }}>{s.service}</span>
              </div>
            ))
          )}
        </div>,
        document.body
      )}
    </div>
  )
}

export { ROW_HEIGHT }
