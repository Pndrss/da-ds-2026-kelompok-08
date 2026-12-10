/**
 * Chart.js Dark & Light Theme Palette Helper
 * Institutional editorial palette with sharp typography & muted gridlines.
 */
export const getChartTheme = (theme = 'light') => {
  const isLight = theme === 'light'
  return {
    isLight,
    textColor: isLight ? '#111827' : '#e5e7eb',
    textSecondary: isLight ? '#374151' : '#b4bcc8',
    textMuted: isLight ? '#6b7280' : '#7c8696',
    gridColor: isLight ? 'rgba(17, 24, 39, 0.08)' : 'rgba(255, 255, 255, 0.07)',
    tooltipBg: isLight ? '#ffffff' : '#181b20',
    tooltipTitle: isLight ? '#111827' : '#eef1f5',
    tooltipBody: isLight ? '#374151' : '#cbd5e1',
    tooltipBorder: isLight ? '#d1d5db' : '#383f4a',
  }
}