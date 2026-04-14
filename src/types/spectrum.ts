export type ItuService =
  | 'FIXED'
  | 'MOBILE'
  | 'LAND MOBILE'
  | 'AERONAUTICAL MOBILE'
  | 'MARITIME MOBILE'
  | 'BROADCASTING'
  | 'AMATEUR'
  | 'AMATEUR-SATELLITE'
  | 'RADIONAVIGATION'
  | 'AERONAUTICAL RADIONAVIGATION'
  | 'MARITIME RADIONAVIGATION'
  | 'RADIONAVIGATION-SATELLITE'
  | 'RADIOLOCATION'
  | 'RADIODETERMINATION-SATELLITE'
  | 'FIXED-SATELLITE'
  | 'MOBILE-SATELLITE'
  | 'BROADCASTING-SATELLITE'
  | 'AERONAUTICAL MOBILE-SATELLITE'
  | 'METEOROLOGICAL AIDS'
  | 'METEOROLOGICAL-SATELLITE'
  | 'EARTH EXPLORATION-SATELLITE'
  | 'SPACE RESEARCH'
  | 'SPACE OPERATION'
  | 'INTER-SATELLITE'
  | 'RADIO ASTRONOMY'
  | 'STANDARD FREQUENCY AND TIME SIGNAL'
  | 'NOT ALLOCATED'

export interface ServiceStrip {
  service: ItuService
  federal: boolean
  non_federal: boolean
}

export interface SpectrumBand {
  id: string
  freq_lower_hz: number
  freq_upper_hz: number
  label: string
  strips: ServiceStrip[]
  rule_citations: string[]
  verified: boolean
  description?: string
}

export interface DecadeConfig {
  label: string
  min: number
  max: number
}

export const DECADES: DecadeConfig[] = [
  { label: 'VLF', min: 3_000,          max: 30_000         },
  { label: 'LF',  min: 30_000,         max: 300_000        },
  { label: 'MF',  min: 300_000,        max: 3_000_000      },
  { label: 'HF',  min: 3_000_000,      max: 30_000_000     },
  { label: 'VHF', min: 30_000_000,     max: 300_000_000    },
  { label: 'UHF', min: 300_000_000,    max: 3_000_000_000  },
  { label: 'SHF', min: 3_000_000_000,  max: 30_000_000_000 },
  { label: 'EHF', min: 30_000_000_000, max: 300_000_000_000 },
]

/** CSS variable name for a given ITU service */
export function serviceColor(svc: ItuService): string {
  const map: Record<ItuService, string> = {
    'FIXED':                           'var(--svc-fixed)',
    'MOBILE':                          'var(--svc-mobile)',
    'LAND MOBILE':                     'var(--svc-land-mobile)',
    'AERONAUTICAL MOBILE':             'var(--svc-aeronautical-mobile)',
    'MARITIME MOBILE':                 'var(--svc-maritime-mobile)',
    'BROADCASTING':                    'var(--svc-broadcasting)',
    'AMATEUR':                         'var(--svc-amateur)',
    'AMATEUR-SATELLITE':               'var(--svc-amateur-satellite)',
    'RADIONAVIGATION':                 'var(--svc-radionavigation)',
    'AERONAUTICAL RADIONAVIGATION':    'var(--svc-aeronautical-radionavigation)',
    'MARITIME RADIONAVIGATION':        'var(--svc-maritime-radionavigation)',
    'RADIONAVIGATION-SATELLITE':       'var(--svc-radionavigation-satellite)',
    'RADIOLOCATION':                   'var(--svc-radiolocation)',
    'RADIODETERMINATION-SATELLITE':    'var(--svc-radiodetermination-satellite)',
    'FIXED-SATELLITE':                 'var(--svc-fixed-satellite)',
    'MOBILE-SATELLITE':                'var(--svc-mobile-satellite)',
    'BROADCASTING-SATELLITE':          'var(--svc-broadcasting-satellite)',
    'AERONAUTICAL MOBILE-SATELLITE':   'var(--svc-aeronautical-mobile-satellite)',
    'METEOROLOGICAL AIDS':             'var(--svc-meteorological-aids)',
    'METEOROLOGICAL-SATELLITE':        'var(--svc-meteorological-satellite)',
    'EARTH EXPLORATION-SATELLITE':     'var(--svc-earth-exploration-satellite)',
    'SPACE RESEARCH':                  'var(--svc-space-research)',
    'SPACE OPERATION':                 'var(--svc-space-operation)',
    'INTER-SATELLITE':                 'var(--svc-inter-satellite)',
    'RADIO ASTRONOMY':                 'var(--svc-radio-astronomy)',
    'STANDARD FREQUENCY AND TIME SIGNAL': 'var(--svc-standard-frequency)',
    'NOT ALLOCATED':                   'var(--svc-not-allocated)',
  }
  return map[svc] ?? 'var(--svc-not-allocated)'
}

/** Short display name for a service */
export function serviceShortName(svc: ItuService): string {
  const map: Partial<Record<ItuService, string>> = {
    'AERONAUTICAL MOBILE': 'AERO MOBILE',
    'AERONAUTICAL RADIONAVIGATION': 'AERO RADNAV',
    'MARITIME RADIONAVIGATION': 'MAR RADNAV',
    'RADIONAVIGATION-SATELLITE': 'RADNAV-SAT',
    'RADIODETERMINATION-SATELLITE': 'RADDET-SAT',
    'FIXED-SATELLITE': 'FIXED-SAT',
    'MOBILE-SATELLITE': 'MOBILE-SAT',
    'BROADCASTING-SATELLITE': 'BCAST-SAT',
    'AERONAUTICAL MOBILE-SATELLITE': 'AERO MOB-SAT',
    'METEOROLOGICAL AIDS': 'MET AIDS',
    'METEOROLOGICAL-SATELLITE': 'MET-SAT',
    'EARTH EXPLORATION-SATELLITE': 'EESS',
    'SPACE RESEARCH': 'SPC RESEARCH',
    'SPACE OPERATION': 'SPC OPERATION',
    'INTER-SATELLITE': 'INTER-SAT',
    'RADIO ASTRONOMY': 'RADIO ASTRON',
    'STANDARD FREQUENCY AND TIME SIGNAL': 'STD FREQ/TIME',
    'NOT ALLOCATED': 'NOT ALLOC',
    'AMATEUR-SATELLITE': 'AMAT-SAT',
    'LAND MOBILE': 'LAND MOBILE',
  }
  return map[svc] ?? svc
}
