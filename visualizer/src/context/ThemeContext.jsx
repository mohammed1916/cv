import { createContext, useState, useContext, useEffect } from 'react'

const ThemeContext = createContext()

const STORAGE_KEY = 'cpviz.theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

// The stored preference is 'system' (follow the device), 'light' or 'dark'.
// Older builds stored only 'light' or 'dark', which still work as-is.
function initialPreference() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    // Ignore localStorage failures (private mode, old browsers).
  }
  return 'system'
}

function systemPrefersDark() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia(DARK_QUERY).matches
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(initialPreference)
  const [systemDark, setSystemDark] = useState(systemPrefersDark)

  // Follow live changes to the device appearance while the preference is 'system'.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const media = window.matchMedia(DARK_QUERY)
    const handleChange = (e) => setSystemDark(e.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const theme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference

  useEffect(() => {
    // The token blocks in index.css key off this attribute; light is the bare
    // :root block, so the attribute is set either way for CSS that wants to
    // target light explicitly.
    document.documentElement.setAttribute('data-theme', theme)
    // Lets form controls, scrollbars and the like follow the theme.
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference)
    } catch {
      // Ignore write failures.
    }
  }, [preference])

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd+Shift+L toggles the theme. Shift keeps it clear of the
      // browser's own Ctrl+L (focus address bar).
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'L' || e.key === 'l')) {
        e.preventDefault()
        setPreference((prev) => {
          const current = prev === 'system' ? (systemPrefersDark() ? 'dark' : 'light') : prev
          return current === 'dark' ? 'light' : 'dark'
        })
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, preference, setTheme: setPreference }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
