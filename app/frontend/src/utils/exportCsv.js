/**
 * Download tabular records as UTF-8 BOM CSV cleanly in browser.
 */
export function downloadCsv(filename, columns, rows) {
  if (!rows || rows.length === 0) return
  const escapeCell = (val) => {
    if (val === null || val === undefined) return ''
    const s = String(val)
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`
    }
    return s
  }

  const header = columns.map(c => escapeCell(c.label)).join(',')
  const body = rows.map(row =>
    columns.map(c => escapeCell(typeof c.accessor === 'function' ? c.accessor(row) : row[c.key])).join(',')
  )
  const csvContent = '\uFEFF' + [header, ...body].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}