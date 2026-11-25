import './BulbSwitcherVisualizer.css'

// Visual limit: only the first 40 bulbs are drawn. The count itself is computed for the full n.
const MAX_DISPLAY = 40

// Unique scene for Problem 319: a row of bulbs where perfect squares are ON, the current i×i
// highlighted, and a readout of i, i×i, n and ans. A bulb k is ON when k is a square and k <= ans².
export default function BulbSwitcherScene({ run, step }) {
  const n = run.input
  const shown = Math.min(n, MAX_DISPLAY)
  const bulbs = Array.from({ length: shown }, (_, index) => index + 1)
  const isOn = number => {
    const root = Math.round(Math.sqrt(number))
    return root * root === number && number <= step.ans * step.ans
  }
  return <div className="bulb-switcher-panel-body" style={{ height: '100%', overflow: 'auto' }}>
    <div className="bulb-switcher-viz">
      <div className="bulb-switcher-step-info"><h3>{step.message}</h3></div>
      <div className="bulb-switcher-readout">
        <div className="bulb-switcher-stat"><span className="bulb-switcher-stat-label">i</span><span className="bulb-switcher-stat-value">{step.i ?? '-'}</span></div>
        <div className="bulb-switcher-stat"><span className="bulb-switcher-stat-label">i * i</span><span className="bulb-switcher-stat-value">{step.iSquared ?? '-'}</span></div>
        <div className="bulb-switcher-stat"><span className="bulb-switcher-stat-label">n</span><span className="bulb-switcher-stat-value">{n}</span></div>
        <div className="bulb-switcher-stat bulb-switcher-stat-ans"><span className="bulb-switcher-stat-label">ans (ON)</span><span className="bulb-switcher-stat-value">{step.ans}</span></div>
      </div>
      <div className="bulb-switcher-bulbs">
        {bulbs.map(number => {
          const on = isOn(number)
          const testing = step.iSquared === number
          return <div key={number} className={`bulb-switcher-bulb${on ? ' is-on' : ''}${testing ? ' is-testing' : ''}`}>
            <span className="bulb-switcher-bulb-glyph" aria-hidden="true">{on ? '●' : '○'}</span>
            <span className="bulb-switcher-bulb-num">{number}</span>
          </div>
        })}
      </div>
      {n > MAX_DISPLAY && <div className="bulb-switcher-hint">Showing bulbs 1..{MAX_DISPLAY} of {n}. The algorithm still computes the full answer ({step.ans} so far).</div>}
      <div className="bulb-switcher-legend">
        <span className="bulb-switcher-legend-item"><span className="bulb-switcher-swatch is-on" /> ON (perfect square)</span>
        <span className="bulb-switcher-legend-item"><span className="bulb-switcher-swatch" /> OFF</span>
        <span className="bulb-switcher-legend-item"><span className="bulb-switcher-swatch is-testing" /> current i*i</span>
      </div>
    </div>
  </div>
}
