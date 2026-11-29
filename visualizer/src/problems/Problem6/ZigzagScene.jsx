// Unique scene for Problem 6: the zigzag grid with characters dropped into rows, the row buckets,
// and the current cursor. It reads only the run and the frame, so stepping backward needs no history.
// Visual limit: the grid is drawn only up to 12 rows and 40 columns. Row strings are always exact.
const GRID_MAX_ROWS = 12
const GRID_MAX_COLS = 40

export default function ZigzagScene({ run, step }) {
  const { s, numRows } = run.input
  const drawGrid = numRows <= GRID_MAX_ROWS && s.length <= GRID_MAX_COLS && run.placements.length > 0
  const placed = run.placements.slice(0, step.placed)
  const cell = new Map(placed.map(item => [`${item.row}-${item.col}`, item]))
  const directionText = step.direction === 1 ? 'down' : step.direction === -1 ? 'up' : 'flat'

  return <div className="zz-scene">
    {drawGrid ? <div className="zz-grid-wrap">
      <div className="zz-grid" style={{ gridTemplateColumns: `repeat(${s.length}, minmax(22px, 1fr))` }} role="table" aria-label="Zigzag grid">
        {Array.from({ length: numRows }, (_, rowIndex) => Array.from({ length: s.length }, (_, col) => {
          const item = cell.get(`${rowIndex}-${col}`)
          const active = step.charIndex === col && step.row === rowIndex
          return <span key={`${rowIndex}-${col}`} className={`zz-cell${item ? ' zz-cell--filled' : ''}${active ? ' zz-cell--active' : ''}`}>
            {item ? item.char : '·'}
          </span>
        }))}
      </div>
    </div> : <p className="zz-note">Grid drawing is limited to 12 rows and 40 characters. The row buckets below are exact.</p>}

    <div className="zz-rows">
      {step.rows.map((value, rowIndex) => <div key={rowIndex}
        className={`zz-row${step.row === rowIndex ? ' zz-row--active' : ''}`}>
        <span className="zz-row-label">Row {rowIndex}</span>
        <span className="zz-row-value">{value || '—'}</span>
      </div>)}
    </div>

    <div className="zz-detail">
      <span>Current char <b>{step.char ?? '—'}</b></span>
      <span>Index <b>{step.charIndex ?? '—'}</b></span>
      <span>Row <b>{step.row ?? '—'}</b></span>
      <span>Next row <b>{step.nextRow ?? '—'}</b></span>
      <span>Direction <b>{directionText}</b></span>
    </div>
    <div className="zz-output"><span>Output so far</span><code>{step.output || '—'}</code></div>

    <style>{`
      .zz-scene{display:flex;flex-direction:column;gap:12px}
      .zz-grid-wrap{overflow-x:auto}
      .zz-grid{display:grid;gap:3px;min-width:max-content}
      .zz-cell{display:flex;align-items:center;justify-content:center;min-height:26px;border-radius:4px;font-family:monospace;font-size:13px;color:var(--text-muted);background:#f9fafb}
      .zz-cell--filled{background:#dbeafe;color:#1e3a8a;font-weight:700}
      .zz-cell--active{background:#fbbf24;color:#111827;outline:2px solid #d97706}
      .zz-note{margin:0;font-size:12px;color:var(--text-muted)}
      .zz-rows{display:flex;flex-direction:column;gap:4px}
      .zz-row{display:flex;gap:10px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:13px}
      .zz-row--active{border-color:#f59e0b;background:#fffbeb;color:#0f172a;}
      .zz-row-label{min-width:64px;color:var(--text-muted)}
      .zz-row-value{font-family:monospace;word-break:break-all}
      .zz-detail{display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:var(--text-muted)}
      .zz-detail b{color:inherit;font-family:monospace;color:var(--text,#111827)}
      .zz-output{display:flex;gap:8px;align-items:baseline;font-size:12px;color:var(--text-muted)}
      .zz-output code{font-size:14px;color:var(--text,#111827)}
    `}</style>
  </div>
}
