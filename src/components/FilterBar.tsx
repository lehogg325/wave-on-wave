import { useState, useMemo, useCallback } from 'react'
import Fuse from 'fuse.js'
import type { ItuService, SpectrumBand } from '../types/spectrum'
import { serviceColor } from '../types/spectrum'
import { useMediaQuery } from '../utils/useMediaQuery'

// Services to show as filter toggles (most common ones)
const FILTER_SERVICES: { id: ItuService; label: string }[] = [
  { id: 'FIXED',                        label: 'FIXED' },
  { id: 'MOBILE',                       label: 'MOBILE' },
  { id: 'LAND MOBILE',                  label: 'LAND MOB' },
  { id: 'AERONAUTICAL MOBILE',          label: 'AERO MOB' },
  { id: 'MARITIME MOBILE',              label: 'MARITIME' },
  { id: 'BROADCASTING',                 label: 'BCAST' },
  { id: 'AMATEUR',                      label: 'AMATEUR' },
  { id: 'RADIONAVIGATION',              label: 'RADNAV' },
  { id: 'RADIOLOCATION',                label: 'RADLOC' },
  { id: 'FIXED-SATELLITE',              label: 'FIXED-SAT' },
  { id: 'MOBILE-SATELLITE',             label: 'MOB-SAT' },
  { id: 'EARTH EXPLORATION-SATELLITE',  label: 'EESS' },
  { id: 'SPACE RESEARCH',               label: 'SPC RES' },
  { id: 'RADIO ASTRONOMY',              label: 'RADIO ASTRON' },
  { id: 'METEOROLOGICAL AIDS',          label: 'MET AIDS' },
]

type FedFilter = 'all' | 'federal' | 'non-federal'

interface FilterBarProps {
  bands: SpectrumBand[]
  onDimmedChange: (dimmed: Set<string> | null) => void
}

export default function FilterBar({ bands, onDimmedChange }: FilterBarProps) {
  const [activeServices, setActiveServices] = useState<Set<ItuService>>(new Set())
  const [fedFilter, setFedFilter] = useState<FedFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [filtersExpanded, setFiltersExpanded] = useState(false)

  const isMobile = useMediaQuery('(max-width: 767px)')

  const fuse = useMemo(() => new Fuse(bands, {
    keys: ['label', 'strips.service'],
    threshold: 0.35,
    includeScore: true,
  }), [bands])

  const hasActiveFilters = activeServices.size > 0 || fedFilter !== 'all' || searchQuery.trim() !== ''

  const computeDimmed = useCallback((
    svcs: Set<ItuService>, fed: FedFilter, query: string
  ): Set<string> | null => {
    if (svcs.size === 0 && fed === 'all' && query.trim() === '') return null

    const searchHits = query.trim()
      ? new Set(fuse.search(query.trim()).map(r => r.item.id))
      : null

    const dimmed = new Set<string>()
    for (const band of bands) {
      const svcMatch = svcs.size === 0 ||
        band.strips.some(s => svcs.has(s.service))
      const fedMatch = fed === 'all' ||
        (fed === 'federal'     && band.strips.some(s => s.federal)) ||
        (fed === 'non-federal' && band.strips.some(s => s.non_federal))
      const searchMatch = searchHits === null || searchHits.has(band.id)

      if (!svcMatch || !fedMatch || !searchMatch) {
        dimmed.add(band.id)
      }
    }
    return dimmed
  }, [bands, fuse])

  const toggleService = useCallback((svc: ItuService) => {
    const next = new Set(activeServices)
    if (next.has(svc)) next.delete(svc)
    else next.add(svc)
    setActiveServices(next)
    onDimmedChange(computeDimmed(next, fedFilter, searchQuery))
  }, [computeDimmed, activeServices, fedFilter, searchQuery, onDimmedChange])

  const setFed = useCallback((val: FedFilter) => {
    setFedFilter(val)
    onDimmedChange(computeDimmed(activeServices, val, searchQuery))
  }, [computeDimmed, activeServices, searchQuery, onDimmedChange])

  const handleSearch = useCallback((q: string) => {
    setSearchQuery(q)
    onDimmedChange(computeDimmed(activeServices, fedFilter, q))
  }, [computeDimmed, activeServices, fedFilter, onDimmedChange])

  const clearAll = useCallback(() => {
    setActiveServices(new Set())
    setFedFilter('all')
    setSearchQuery('')
    onDimmedChange(null)
  }, [onDimmedChange])

  const btnBase: React.CSSProperties = {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '9px',
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    padding: '3px 7px',
    cursor: 'pointer',
    border: '1px solid',
    background: 'none',
    transition: 'background 0.08s, color 0.08s',
    whiteSpace: 'nowrap',
    lineHeight: 1.5,
  }

  const activeCount = activeServices.size + (fedFilter !== 'all' ? 1 : 0) + (searchQuery.trim() ? 1 : 0)
  const showFilters = !isMobile || filtersExpanded

  return (
    <div style={{
      padding: '10px 24px',
      borderBottom: '1px solid rgba(140,140,140,0.12)',
      backgroundColor: 'rgba(13,13,20,0.97)',
      zIndex: 20,
      flexShrink: 0,
    }}>
      {/* Mobile toggle row */}
      {isMobile && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: filtersExpanded ? 8 : 0 }}>
          <button
            onClick={() => setFiltersExpanded(e => !e)}
            style={{
              ...btnBase,
              borderColor: activeCount > 0 ? 'var(--color-signal-orange)' : 'rgba(140,140,140,0.35)',
              color: activeCount > 0 ? 'var(--color-signal-orange)' : 'var(--color-photographic-gray)',
            }}
          >
            {filtersExpanded ? 'HIDE FILTERS' : `FILTERS${activeCount > 0 ? ` (${activeCount})` : ''}`}
          </button>
          {hasActiveFilters && !filtersExpanded && (
            <button
              onClick={clearAll}
              style={{
                ...btnBase,
                border: 'none',
                borderBottom: '1px solid var(--color-signal-orange)',
                color: 'var(--color-signal-orange)',
                background: 'none',
              }}
            >
              CLEAR
            </button>
          )}
        </div>
      )}

      {/* Filter controls — always visible on desktop, toggled on mobile */}
      {showFilters && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>

          {/* Service toggles */}
          {FILTER_SERVICES.map(svc => {
            const active = activeServices.has(svc.id)
            const color = serviceColor(svc.id)
            return (
              <button
                key={svc.id}
                onClick={() => toggleService(svc.id)}
                aria-pressed={active}
                style={{
                  ...btnBase,
                  borderColor: color,
                  borderLeftWidth: 3,
                  color: active ? 'var(--color-deep-space)' : color,
                  backgroundColor: active ? color : 'transparent',
                }}
              >
                {svc.label}
              </button>
            )
          })}

          {/* Divider */}
          <div style={{ width: 1, height: 16, backgroundColor: 'rgba(140,140,140,0.25)', margin: '0 3px' }} />

          {/* Fed/Non-Fed three-state */}
          {(['all', 'federal', 'non-federal'] as FedFilter[]).map(val => {
            const labels = { all: 'ALL', federal: 'FED', 'non-federal': 'NON-FED' }
            const active = fedFilter === val
            return (
              <button
                key={val}
                onClick={() => setFed(val)}
                aria-pressed={active}
                style={{
                  ...btnBase,
                  borderColor: active ? 'var(--color-celestial-blue)' : 'rgba(140,140,140,0.35)',
                  color: active ? 'var(--color-deep-space)' : 'var(--color-photographic-gray)',
                  backgroundColor: active ? 'var(--color-celestial-blue)' : 'transparent',
                }}
              >
                {labels[val]}
              </button>
            )
          })}

          {/* Divider */}
          <div style={{ width: 1, height: 16, backgroundColor: 'rgba(140,140,140,0.25)', margin: '0 3px' }} />

          {/* Search */}
          <input
            type="search"
            value={searchQuery}
            onChange={e => handleSearch(e.target.value)}
            placeholder="SEARCH..."
            aria-label="Search spectrum allocations"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.06em',
              backgroundColor: 'transparent',
              border: '1px solid rgba(140,140,140,0.35)',
              color: 'var(--color-lunar-white)',
              padding: '3px 8px',
              outline: 'none',
              width: 120,
            }}
          />

          {hasActiveFilters && !isMobile && (
            <button
              onClick={clearAll}
              style={{
                ...btnBase,
                border: 'none',
                borderBottom: '1px solid var(--color-signal-orange)',
                color: 'var(--color-signal-orange)',
                marginLeft: 'auto',
                background: 'none',
              }}
            >
              CLEAR
            </button>
          )}

          {hasActiveFilters && isMobile && (
            <button
              onClick={clearAll}
              style={{
                ...btnBase,
                border: 'none',
                borderBottom: '1px solid var(--color-signal-orange)',
                color: 'var(--color-signal-orange)',
                background: 'none',
              }}
            >
              CLEAR ALL
            </button>
          )}
        </div>
      )}
    </div>
  )
}
