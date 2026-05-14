import { useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import './index.css'
import type { SpectrumBand } from './types/spectrum'
import SpectrumViewer from './components/SpectrumViewer'
import DetailPanel from './components/DetailPanel'
import FilterBar from './components/FilterBar'
import Legend from './components/Legend'
import spectrumData from './data/spectrum.json'

const bands = spectrumData as SpectrumBand[]

const reviewMode =
  new URLSearchParams(window.location.search).get('review') === 'true' &&
  import.meta.env.DEV

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [dimmedIds, setDimmedIds] = useState<Set<string> | null>(null)
  const [legendOpen, setLegendOpen] = useState(false)

  const selectedId = searchParams.get('band')

  const selectedBand = selectedId
    ? bands.find(b => b.id === selectedId) ?? null
    : null

  const handleBandClick = useCallback((band: SpectrumBand) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      if (next.get('band') === band.id) next.delete('band')
      else next.set('band', band.id)
      return next
    }, { replace: true })
  }, [setSearchParams])

  const handlePanelClose = useCallback(() => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.delete('band')
      return next
    }, { replace: true })
  }, [setSearchParams])

  const totalVerified = reviewMode ? bands.filter(b => b.verified).length : 0

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-deep-space)',
      color: 'var(--color-lunar-white)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Masthead */}
      <header style={{
        padding: '24px 24px 18px',
        borderBottom: '1px solid var(--color-signal-orange)',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 16,
      }}>
        <div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-signal-orange)',
            marginBottom: 8,
          }}>
            THE ANSIBLE SPECTRUM EXPLORER
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            fontSize: 'clamp(18px, 3vw, 34px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            color: 'var(--color-lunar-white)',
            margin: '0 0 5px 0',
          }}>
            United States Radio Frequency Allocations · Interactive Edition
          </h1>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            color: 'var(--color-photographic-gray)',
            margin: 0,
            letterSpacing: '0.06em',
          }}>
            A PUBLICATION OF THE FOUNDATION FOR AMERICAN INNOVATION
          </p>
        </div>
        <button
          onClick={() => setLegendOpen(o => !o)}
          aria-pressed={legendOpen}
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '9px',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            padding: '4px 9px',
            cursor: 'pointer',
            border: '1px solid',
            borderColor: legendOpen ? 'var(--color-signal-orange)' : 'rgba(140,140,140,0.4)',
            color: legendOpen ? 'var(--color-deep-space)' : 'var(--color-photographic-gray)',
            backgroundColor: legendOpen ? 'var(--color-signal-orange)' : 'transparent',
            transition: 'background 0.08s, color 0.08s',
            flexShrink: 0,
            marginTop: 2,
          }}
        >
          LEGEND
        </button>
      </header>

      {/* ◈ Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 24px', flexShrink: 0 }}>
        <span style={{ fontFamily: 'serif', color: 'var(--color-signal-orange)', fontSize: '11px' }}>◈</span>
        <div style={{ flex: 1, height: 1, backgroundColor: 'var(--color-signal-orange)', opacity: 0.18 }} />
      </div>

      {/* Filter bar */}
      <FilterBar bands={bands} onDimmedChange={setDimmedIds} />

      {/* ◈ Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 24px', flexShrink: 0 }}>
        <span style={{ fontFamily: 'serif', color: 'var(--color-signal-orange)', fontSize: '11px' }}>◈</span>
        <div style={{ flex: 1, height: 1, backgroundColor: 'var(--color-signal-orange)', opacity: 0.18 }} />
      </div>

      {/* Main */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}>
          <SpectrumViewer
            bands={bands}
            selectedId={selectedId}
            onBandClick={handleBandClick}
            dimmedIds={dimmedIds}
            reviewMode={reviewMode}
          />
          <footer style={{ padding: '14px 24px 22px', borderTop: '1px solid rgba(140,140,140,0.12)' }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              color: 'var(--color-photographic-gray)',
              margin: 0,
              lineHeight: 1.7,
              letterSpacing: '0.04em',
            }}>
              DATA SOURCE: FCC TABLE OF FREQUENCY ALLOCATIONS, APRIL 2026. CHART UPDATED APRIL 2026.
              NOT ALL SEGMENTS HAVE BEEN EDITORIALLY VERIFIED — SEE INDIVIDUAL ENTRIES.
            </p>
          </footer>
        </div>

        <DetailPanel band={selectedBand} onClose={handlePanelClose} reviewMode={reviewMode} />
        <Legend open={legendOpen} onClose={() => setLegendOpen(false)} />
      </div>

      {/* Review counter */}
      {reviewMode && (
        <div style={{
          position: 'fixed', bottom: 20, left: 20,
          backgroundColor: 'rgba(13,13,20,0.95)',
          border: '1px solid var(--color-vacuum-tube-amber)',
          padding: '7px 12px',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '10px',
          color: 'var(--color-vacuum-tube-amber)',
          zIndex: 200,
          letterSpacing: '0.08em',
        }}>
          {totalVerified} / {bands.length} verified
        </div>
      )}
    </div>
  )
}
