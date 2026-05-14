/**
 * Format a frequency in Hz to a human-readable string.
 * Below 1 MHz → kHz, 1 MHz–1 GHz → MHz, above 1 GHz → GHz.
 */
export function formatFrequency(hz: number): string {
  if (hz < 1_000_000) {
    const v = hz / 1_000
    return `${+v.toPrecision(4)} kHz`
  }
  if (hz < 1_000_000_000) {
    const v = hz / 1_000_000
    return `${+v.toPrecision(4)} MHz`
  }
  const v = hz / 1_000_000_000
  return `${+v.toPrecision(4)} GHz`
}

/**
 * Log-scale width of a segment within a decade row, as a percentage.
 */
export function logScaleWidth(
  segLo: number,
  segHi: number,
  rowMin: number,
  rowMax: number
): number {
  const lo = Math.max(segLo, rowMin)
  const hi = Math.min(segHi, rowMax)
  if (lo >= hi) return 0
  return (
    (Math.log10(hi) - Math.log10(lo)) /
    (Math.log10(rowMax) - Math.log10(rowMin)) *
    100
  )
}

/**
 * Log-scale left offset of a segment within a decade row, as a percentage.
 */
export function logScaleLeft(
  segLo: number,
  rowMin: number,
  rowMax: number
): number {
  const lo = Math.max(segLo, rowMin)
  return (
    (Math.log10(lo) - Math.log10(rowMin)) /
    (Math.log10(rowMax) - Math.log10(rowMin)) *
    100
  )
}

/**
 * Generate frequency tick positions within a decade for display.
 */
export function generateTicks(rowMin: number, rowMax: number): number[] {
  const mid = [2, 3, 5, 7].map(m => rowMin * m).filter(t => t > rowMin && t < rowMax)
  return [rowMin, ...mid, rowMax]
}
