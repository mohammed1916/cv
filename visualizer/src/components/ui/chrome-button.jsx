import './chrome-button.css'

/**
 * Dependency-free chrome (polished metal) button.
 * Pure CSS gradients and a sheen sweep on hover; no animation library.
 */
export default function ChromeButton({ className = '', children, type = 'button', ...rest }) {
  return (
    <button type={type} className={`chrome-btn ${className}`.trim()} {...rest}>
      <span className="chrome-btn-label">{children}</span>
    </button>
  )
}
