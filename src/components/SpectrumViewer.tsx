import type { SpectrumBand } from '../types/spectrum'
import { DECADES } from '../types/spectrum'
import BandRow from './BandRow'

interface SpectrumViewerProps {
  bands: SpectrumBand[]
  selectedId: string | null
  onBandClick: (band: SpectrumBand) => void
  dimmedIds: Set<string> | null
  reviewMode: boolean
}

export default function SpectrumViewer({
  bands, selectedId, onBandClick, dimmedIds, reviewMode,
}: SpectrumViewerProps) {
  return (
    <div role="main" aria-label="U.S. Radio Spectrum Allocation Chart">
      {/* Sticky sub-header */}
      <div style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'var(--color-deep-space)',
        zIndex: 10,
        padding: '12px 24px 10px',
        borderBottom: '1px solid rgba(255,79,0,0.15)',
      }}>
        <span style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontWeight: 700,
          fontSize: '13px',
          color: 'var(--color-photographic-gray)',
        }}>
          U.S. Radio Spectrum · 9 kHz – 300 GHz
        </span>
      </div>

      <div style={{ padding: '8px 24px 40px' }}>
        {DECADES.map(decade => (
          <div key={decade.label} style={{ marginBottom: 6 }}>
            <BandRow
              decade={decade}
              bands={bands}
              selectedId={selectedId}
              onBandClick={onBandClick}
              dimmedIds={dimmedIds}
              reviewMode={reviewMode}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
