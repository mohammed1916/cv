import { useTheme } from '../context/ThemeContext'
import './ThemeToggle.css'

const OPTIONS = [
  { value: 'system', label: 'System theme (follow device)' },
  { value: 'light', label: 'Light theme' },
  { value: 'dark', label: 'Dark theme' },
]

function Icon({ value }) {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false }
  if (value === 'light') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    )
  }
  if (value === 'dark') {
    return (
      <svg {...common}>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  )
}

export default function ThemeToggle() {
  const { preference, setTheme } = useTheme()

  return (
    <div className="theme-toggle-panel" role="group" aria-label="Appearance">
      {OPTIONS.map((option) => {
        const selected = preference === option.value
        return (
          <button
            key={option.value}
            type="button"
            className="theme-toggle-btn"
            onClick={() => setTheme(option.value)}
            title={option.label}
            aria-label={option.label}
            aria-pressed={selected}
          >
            <Icon value={option.value} />
          </button>
        )
      })}
    </div>
  )
}
