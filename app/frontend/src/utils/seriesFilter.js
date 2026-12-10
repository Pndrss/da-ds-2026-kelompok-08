/**
 * Shared time-horizon filter helpers for prediction & trend line charts.
 * Supports: Max (2016-2026), 3Yrs (2023-2026), Custom Period (startYear..endYear).
 */

export const ALL_YEARS_WITH_FORECAST = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]

export function resolveYearWindow(horizon, customStart = 2016, customEnd = 2026, includeForecast = true) {
  const maxYear = includeForecast ? 2026 : 2025
  if (horizon === '3yrs') {
    return { start: 2023, end: maxYear }
  }
  if (horizon === 'custom') {
    const s = Math.min(Number(customStart) || 2016, Number(customEnd) || maxYear)
    const e = Math.max(Number(customStart) || 2016, Number(customEnd) || maxYear)
    return { start: Math.max(2016, s), end: Math.min(maxYear, e) }
  }
  return { start: 2016, end: maxYear }
}

export function getEffectiveLabels({ horizon, startYear, endYear, includeForecast }) {
  const { start, end } = resolveYearWindow(horizon, startYear, endYear, includeForecast)
  const years = []
  for (let y = start; y <= end; y++) {
    years.push(y)
  }
  return {
    labels: years,
    available: years.length > 0,
  }
}