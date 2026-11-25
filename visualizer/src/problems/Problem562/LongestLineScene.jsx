// Unique scene for Problem 562: the binary matrix with the current cell, the four run lengths
// computed for that cell, and the running best. It reads only the frame it is given.
const DIRECTIONS = [
  { key: 'horizontal', label: 'Horizontal', color: '#1b6df5' },
  { key: 'vertical', label: 'Vertical', color: '#0c865d' },
  { key: 'diagonal', label: 'Diagonal', color: '#8553f6' },
  { key: 'antiDiagonal', label: 'Anti-diagonal', color: '#e0177a' },
]

export default function LongestLineScene({ run, step }) {
  const matrix = run.input
  const current = step.cell
  const isCurrent = (i, j) => current !== null && current[0] === i && current[1] === j
  const runs = step.runs ?? {}
  return <div className="ll-scene">
    <section aria-label="Binary matrix">
      <h4>Matrix ({matrix.length} × {matrix[0].length})</h4>
      <div className="ll-grid" style={{ gridTemplateColumns: `repeat(${matrix[0].length}, minmax(0, 40px))` }}>
        {matrix.flatMap((row, i) => row.map((value, j) => {
          const state = isCurrent(i, j) ? ' ll-cell--current' : value === 1 ? ' ll-cell--one' : ''
          return <span key={`${i}-${j}`} className={`ll-cell${state}`} aria-label={`row ${i}, column ${j}, value ${value}`}>{value}</span>
        }))}
      </div>
    </section>
    <section aria-label="Run lengths at the current cell">
      <h4>{current === null ? 'Run lengths at the current cell' : `Runs ending at [${current[0]},${current[1]}] (value ${step.value})`}</h4>
      {current === null || step.value === 0
        ? <span className="ll-empty">{step.phase === 'done' ? 'scan complete' : current === null ? 'no cell scanned yet' : 'a 0 cell has no runs'}</span>
        : <div className="ll-runs">
            {DIRECTIONS.map(direction => {
              const value = runs[direction.key === 'antiDiagonal' ? 'antiDiagonal' : direction.key]
              const shown = value === undefined ? '…' : value
              const active = step.direction === direction.key || (step.direction === 'anti-diagonal' && direction.key === 'antiDiagonal')
              return <div key={direction.key} className={`ll-run${active ? ' ll-run--active' : ''}`} style={{ borderColor: direction.color }}>
                <span style={{ color: direction.color }}>{direction.label}</span>
                <strong>{shown}</strong>
              </div>
            })}
          </div>}
    </section>
    <div className="ll-best">Longest so far: <strong>{step.best}</strong></div>
    <style>{`
      .ll-scene{display:flex;flex-direction:column;gap:12px}
      .ll-scene h4{margin:0 0 6px;font-size:12px}
      .ll-grid{display:grid;gap:4px;justify-content:start}
      .ll-cell{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:1px solid var(--border);border-radius:4px;background:var(--code-bg);color:var(--text-muted);font-family:monospace;font-weight:700}
      .ll-cell--one{background:var(--surface2);color:#b45309}
      .ll-cell--current{border:3px solid #f59e0b;background:#fef3c7;color:#111827}
      .ll-runs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .ll-run{display:flex;justify-content:space-between;align-items:center;padding:8px;border:2px solid;border-radius:6px;background:var(--surface2);font-size:12px}
      .ll-run strong{font-family:monospace;font-size:16px;color:var(--text)}
      .ll-run--active{box-shadow:0 0 0 2px #f59e0b}
      .ll-empty{color:var(--text-muted);font-size:12px}
      .ll-best{font-size:14px;color:var(--text)}
    `}</style>
  </div>
}
