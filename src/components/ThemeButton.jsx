import { useEffect, useState } from 'react'

const COLOURS = { dark: '#0a0a0a', light: '#ffffff' }
const current = () => document.documentElement.dataset.theme ?? 'dark'

// The saved choice is applied in index.html, before the page is drawn.
export default function ThemeButton() {
  const [theme, setTheme] = useState(current)

  // There are two of these buttons, so each one listens for the other.
  useEffect(() => {
    const sync = () => setTheme(current())
    addEventListener('themechange', sync)
    return () => removeEventListener('themechange', sync)
  }, [])

  const next = theme === 'dark' ? 'light' : 'dark'
  const change = () => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOURS[next])
    try { localStorage.setItem('theme', next) } catch { /* private browsing: the choice just isn't saved */ }
    dispatchEvent(new Event('themechange'))
  }

  const label = `Switch to ${next === 'light' ? 'white' : 'black'} background`
  return (
    <button className="theme" type="button" onClick={change} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {next === 'light'
          ? <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400" /></>
          : <path d="M20.500 14.200A8.500 8.500 0 1 1 9.800 3.500a6.800 6.800 0 0 0 10.700 10.700z" />}
      </svg>
    </button>
  )
}
