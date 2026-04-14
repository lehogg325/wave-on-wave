import type { DecadeConfig, SpectrumBand } from '../types/spectrum'
import { formatFrequency, generateTicks, logScaleLeft } from '../utils/frequency'
import Band, { ROW_HEIGHT } from './Band'

interface BandRowProps {
  decade: DecadeConfig
  bands: SpectrumBand[]
  selectedId: string | null
  onBandClick: (band: SpectrumBand) => void
  dimmedIds: Set<string> | null
  reviewMode: boolean
}

export default function BandRow({
  decade, bands, selectedId, onBandClick, dimmedIds, reviewMode,
}: BandRowProps) {
  const ticks = generateTicks(decade.min, decade.max)

  const rowBands = bands.filter(
    b => b.freq_lower_hz < decade.max && b.freq_upper_hz > decade.min
  )

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>

        {/* Decade label */}
        <div style={{
          width: 44,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: 8,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.12em',
          color: 'var(--color-signal-orange)',
          textTransform: 'uppercase',
        }}>
          {decade.label}
        </div>

        {/* Row track */}
        <div style={{ flex: 1 }}>
          {/* Segment area */}
          <div style={{
            position: 'relative',
            height: ROW_HEIGHT,
            backgroundColor: '#111118',
            overflow: 'visible',
          }}>
            {rowBands.map(band => (
              <Band
                key={band.id}
                band={band}
                rowMin={decade.min}
                rowMax={decade.max}
                selected={band.id === selectedId}
                dimmed={dimmedIds !== null && dimmedIds.has(band.id)}
                reviewMode={reviewMode}
                onClick={onBandClick}
              />
            ))}
          </div>

          {/* Signal Orange rule */}
          <div style={{
            height: 1,
            backgroundColor: 'var(--color-signal-orange)',
            opacity: 0.35,
          }} />

          {/* Tick marks */}
          <div style={{ position: 'relative', height: 18, overflow: 'visible' }}>
            {ticks.map((tick, i) => {
              const left = logScaleLeft(tick, decade.min, decade.max)
              return (
                <div key={i} style={{
                  position: 'absolute',
                  left: `${left}%`,
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}>
                  <div style={{
                    width: 1,
                    height: 3,
                    backgroundColor: 'var(--color-photographic-gray)',
                    opacity: 0.45,
                  }} />
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '8px',
                    color: 'var(--color-photographic-gray)',
                    whiteSpace: 'nowrap',
                    marginTop: 1,
                    opacity: 0.8,
                  }}>
                    {formatFrequency(tick)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
