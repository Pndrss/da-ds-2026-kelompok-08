import { useState, useEffect } from 'react'
import { IconSun, IconMoon, IconClock, IconActivity } from './Icons'

export default function ThemeClockHeader({ theme, onToggleTheme }) {
  const [timeStr, setTimeStr] = useState('')
  const [dateStr, setDateStr] = useState('')

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      setTimeStr(`${hours}:${minutes}:${seconds} WIB`)

      const options = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }
      setDateStr(now.toLocaleDateString('id-ID', options))
    }

    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="theme-clock-container">
      {/* Live System Stack Health Pill */}
      <div className="system-health-pill" title="Arsitektur Multi-Service Docker Terhubung">
        <span className="health-dot active" />
        <span className="health-text">Postgres &bull; ML:8000 &bull; Go:8080</span>
      </div>

      {/* Live Clock Widget */}
      <div className="live-clock-widget" title={`Waktu Server & Klien: ${dateStr}`}>
        <IconClock size={15} color="var(--accent-blue)" />
        <span className="live-clock-time">{timeStr}</span>
      </div>

      {/* Theme Toggle Button */}
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={onToggleTheme}
        title={`Ganti ke mode ${theme === 'dark' ? 'terang' : 'gelap'}`}
        aria-label="Toggle Theme"
      >
        {theme === 'dark' ? (
          <>
            <IconSun size={16} color="#fbbf24" />
            <span className="theme-label">Terang</span>
          </>
        ) : (
          <>
            <IconMoon size={16} color="#3b82f6" />
            <span className="theme-label">Gelap</span>
          </>
        )}
      </button>
    </div>
  )
}