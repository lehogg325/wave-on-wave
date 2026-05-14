import { useEffect } from 'react'
import type { SpectrumBand } from '../types/spectrum'
import { serviceColor } from '../types/spectrum'
import { formatFrequency } from '../utils/frequency'
import { useMediaQuery } from '../utils/useMediaQuery'

interface DetailPanelProps {
  band: SpectrumBand | null
  onClose: () => void
  reviewMode: boolean
}

function makeCitationHref(citation: string): string | null {
  const cfr = citation.match(/47 CFR Part (\d+)/)
  if (cfr) return `https://www.ecfr.gov/current/title-47/part-${cfr[1]}`
  return null
}

export default function DetailPanel({ band, onClose, reviewMode }: DetailPanelProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const isOpen = band !== null
  const isMobile = useMediaQuery('(max-width: 767px)')

  const panelStyle: React.CSSProperties = {
    position: 'fixed',
    top: isMobile ? 'auto' : 0,
    bottom: isMobile ? 0 : undefined,
    right: 0,
    width: isMobile ? '100%' : '380px',
    height: isMobile ? '60vh' : '100vh',
    backgroundColor: '#0c0c16',
    borderLeft: isMobile ? 'none' : '1px solid var(--color-signal-orange)',
    borderTop: isMobile ? '1px solid var(--color-signal-orange)' : 'none',
    overflowY: 'auto',
    transform: isOpen
      ? 'translateX(0)'
      : isMobile ? 'translateY(100%)' : 'translateX(100%)',
    transition: 'transform 0.22s ease',
    zIndex: 10000,
    display: 'flex',
    flexDirection: 'column',
  }

  if (!isOpen) {
    return (
      <div style={panelStyle} aria-hidden="true">
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
          textAlign: 'center',
        }}>
          <p style={{
            fontFamily: "'Lora', Georgia, serif",
            fontStyle: 'italic',
            fontSize: '15px',
            color: 'var(--color-photographic-gray)',
            lineHeight: 1.7,
            margin: 0,
          }}>
            Click any band segment<br />to explore its uses.
          </p>
        </div>
      </div>
    )
  }

  const activeStrips = band.strips.filter(s => s.service !== 'NOT ALLOCATED')

  return (
    <div style={panelStyle} role="complementary" aria-label="Band details">
      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Close panel"
        style={{
          position: 'absolute',
          top: 14,
          right: 14,
          background: 'none',
          border: 'none',
          color: 'var(--color-photographic-gray)',
          cursor: 'pointer',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '18px',
          lineHeight: 1,
          padding: 4,
          zIndex: 10,
        }}
      >
        ×
      </button>

      <div style={{ padding: '24px 20px', flex: 1 }}>
        {/* Review banner */}
        {reviewMode && !band.verified && (
          <div style={{
            backgroundColor: 'rgba(201,123,47,0.15)',
            border: '1px solid var(--color-vacuum-tube-amber)',
            padding: '7px 10px',
            marginBottom: 18,
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '9px',
            color: 'var(--color-vacuum-tube-amber)',
            letterSpacing: '0.08em',
          }}>
            [UNVERIFIED — PENDING EDITORIAL REVIEW]
          </div>
        )}

        {/* Frequency range */}
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontWeight: 700,
          fontSize: '24px',
          color: 'var(--color-lunar-white)',
          lineHeight: 1.15,
          marginBottom: 6,
        }}>
          {formatFrequency(band.freq_lower_hz)} – {formatFrequency(band.freq_upper_hz)}
        </div>

        {/* Service count / unallocated status */}
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '10px',
          letterSpacing: '0.1em',
          marginBottom: 20,
          color: activeStrips.length === 0
            ? 'var(--color-vacuum-tube-amber)'
            : 'var(--color-photographic-gray)',
        }}>
          {activeStrips.length === 0
            ? 'NOT ALLOCATED — NO SERVICES ASSIGNED'
            : `${activeStrips.length} SERVICE${activeStrips.length !== 1 ? 'S' : ''} ALLOCATED`}
        </div>

        {/* Description */}
        {band.description && (
          <div style={{
            fontFamily: "'Lora', Georgia, serif",
            fontSize: '13px',
            lineHeight: 1.75,
            color: 'rgba(245,242,236,0.82)',
            marginBottom: 22,
          }}>
            {band.description}
          </div>
        )}

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <span style={{ color: 'var(--color-signal-orange)', fontSize: '12px' }}>◈</span>
          <div style={{ flex: 1, height: 1, backgroundColor: 'var(--color-signal-orange)', opacity: 0.3 }} />
        </div>

        {/* Service strips legend */}
        <div style={{ marginBottom: 24 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '9px',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--color-photographic-gray)',
            marginBottom: 10,
          }}>
            ALLOCATIONS
          </div>

          {activeStrips.length === 0 ? (
            <div style={{
              fontFamily: "'Lora', Georgia, serif",
              fontStyle: 'italic',
              fontSize: '13px',
              color: 'var(--color-photographic-gray)',
              lineHeight: 1.6,
              padding: '10px 0',
            }}>
              This frequency range is currently unallocated by the FCC. No radio services have been assigned to it.
            </div>
          ) : (
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {band.strips.filter(s => s.service !== 'NOT ALLOCATED').map((strip) => (
                <li key={strip.service} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 8,
                }}>
                  {/* Color swatch */}
                  <div style={{
                    width: 14,
                    height: 14,
                    flexShrink: 0,
                    backgroundColor: serviceColor(strip.service),
                    border: '1px solid rgba(255,255,255,0.1)',
                  }} />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '11px',
                      color: 'var(--color-lunar-white)',
                      letterSpacing: '0.04em',
                    }}>
                      {strip.service}
                    </div>
                    {/* Fed/Non-fed status */}
                    <div style={{ display: 'flex', gap: 5, marginTop: 2 }}>
                      {strip.federal && (
                        <span style={{
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: '8px',
                          color: 'var(--color-celestial-blue)',
                          border: '1px solid var(--color-celestial-blue)',
                          padding: '1px 4px',
                          letterSpacing: '0.08em',
                        }}>FED</span>
                      )}
                      {strip.non_federal && (
                        <span style={{
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: '8px',
                          color: 'var(--color-oxidized-copper)',
                          border: '1px solid var(--color-oxidized-copper)',
                          padding: '1px 4px',
                          letterSpacing: '0.08em',
                        }}>NON-FED</span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <span style={{ color: 'var(--color-signal-orange)', fontSize: '12px' }}>◈</span>
          <div style={{ flex: 1, height: 1, backgroundColor: 'var(--color-signal-orange)', opacity: 0.3 }} />
        </div>

        {/* Regulatory Citations */}
        {band.rule_citations.length > 0 && (
          <div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--color-photographic-gray)',
              marginBottom: 10,
            }}>
              REGULATORY CITATIONS
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {band.rule_citations.map((cite) => {
                const href = makeCitationHref(cite)
                return (
                  <li key={cite} style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 8,
                    marginBottom: 5,
                  }}>
                    <span style={{ color: 'var(--color-signal-orange)', fontSize: '7px', flexShrink: 0 }}>◈</span>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '11px',
                        color: 'var(--color-celestial-blue)',
                        textDecoration: 'none',
                      }}>
                        {cite}
                      </a>
                    ) : (
                      <span style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '11px',
                        color: 'var(--color-photographic-gray)',
                      }}>{cite}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
