import type { ItuService } from '../types/spectrum'
import { serviceColor } from '../types/spectrum'

interface LegendProps {
  open: boolean
  onClose: () => void
}

const ALL_SERVICES: { id: ItuService; label: string }[] = [
  { id: 'FIXED',                              label: 'Fixed' },
  { id: 'MOBILE',                             label: 'Mobile' },
  { id: 'LAND MOBILE',                        label: 'Land Mobile' },
  { id: 'AERONAUTICAL MOBILE',                label: 'Aeronautical Mobile' },
  { id: 'MARITIME MOBILE',                    label: 'Maritime Mobile' },
  { id: 'BROADCASTING',                       label: 'Broadcasting' },
  { id: 'AMATEUR',                            label: 'Amateur' },
  { id: 'AMATEUR-SATELLITE',                  label: 'Amateur-Satellite' },
  { id: 'RADIONAVIGATION',                    label: 'Radionavigation' },
  { id: 'AERONAUTICAL RADIONAVIGATION',       label: 'Aeronautical Radnav' },
  { id: 'MARITIME RADIONAVIGATION',           label: 'Maritime Radnav' },
  { id: 'RADIONAVIGATION-SATELLITE',          label: 'Radionavigation-Satellite' },
  { id: 'RADIOLOCATION',                      label: 'Radiolocation' },
  { id: 'RADIODETERMINATION-SATELLITE',       label: 'Radiodetermination-Satellite' },
  { id: 'FIXED-SATELLITE',                    label: 'Fixed-Satellite' },
  { id: 'MOBILE-SATELLITE',                   label: 'Mobile-Satellite' },
  { id: 'BROADCASTING-SATELLITE',             label: 'Broadcasting-Satellite' },
  { id: 'AERONAUTICAL MOBILE-SATELLITE',      label: 'Aeronautical Mobile-Satellite' },
  { id: 'METEOROLOGICAL AIDS',                label: 'Meteorological Aids' },
  { id: 'METEOROLOGICAL-SATELLITE',           label: 'Meteorological-Satellite' },
  { id: 'EARTH EXPLORATION-SATELLITE',        label: 'Earth Exploration-Satellite' },
  { id: 'SPACE RESEARCH',                     label: 'Space Research' },
  { id: 'SPACE OPERATION',                    label: 'Space Operation' },
  { id: 'INTER-SATELLITE',                    label: 'Inter-Satellite' },
  { id: 'RADIO ASTRONOMY',                    label: 'Radio Astronomy' },
  { id: 'STANDARD FREQUENCY AND TIME SIGNAL', label: 'Std Freq & Time Signal' },
  { id: 'NOT ALLOCATED',                      label: 'Not Allocated' },
]

export default function Legend({ open, onClose }: LegendProps) {
  const panelStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '280px',
    height: '100vh',
    backgroundColor: '#0c0c16',
    borderRight: '1px solid var(--color-signal-orange)',
    overflowY: 'auto',
    transform: open ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.22s ease',
    zIndex: 10000,
    display: 'flex',
    flexDirection: 'column',
  }

  return (
    <div style={panelStyle} role="complementary" aria-label="Service color legend" aria-hidden={!open}>
      <div style={{ padding: '20px 18px', flex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--color-signal-orange)',
              marginBottom: 4,
            }}>
              SERVICE LEGEND
            </div>
            <div style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              fontSize: '16px',
              color: 'var(--color-lunar-white)',
            }}>
              ITU Allocations
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close legend"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-photographic-gray)',
              cursor: 'pointer',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '18px',
              lineHeight: 1,
              padding: 4,
            }}
          >
            ×
          </button>
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
          <span style={{ color: 'var(--color-signal-orange)', fontSize: '10px' }}>◈</span>
          <div style={{ flex: 1, height: 1, backgroundColor: 'var(--color-signal-orange)', opacity: 0.3 }} />
        </div>

        {/* Service list */}
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {ALL_SERVICES.map(svc => (
            <li key={svc.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
              <div style={{
                width: 16,
                height: 16,
                flexShrink: 0,
                backgroundColor: serviceColor(svc.id),
                border: '1px solid rgba(255,255,255,0.08)',
              }} />
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                color: 'var(--color-lunar-white)',
                letterSpacing: '0.03em',
                lineHeight: 1.4,
              }}>
                {svc.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Footer note */}
        <div style={{
          marginTop: 20,
          paddingTop: 14,
          borderTop: '1px solid rgba(140,140,140,0.12)',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '8px',
          color: 'var(--color-photographic-gray)',
          lineHeight: 1.7,
          letterSpacing: '0.04em',
        }}>
          COLORS MATCHED TO NTIA SPECTRUM WALL CHART PALETTE.
        </div>
      </div>
    </div>
  )
}
