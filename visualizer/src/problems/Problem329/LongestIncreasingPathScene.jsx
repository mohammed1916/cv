// Unique scene for Problem 329: the input grid beside the memo grid, with the DFS stack, the
// neighbour being checked, and the global best. Reads only the frame it is given.
export default function LongestIncreasingPathScene({ run, step }) {
  const matrix = run.input
  const cols = matrix[0].length
  const key = (r, c) => `${r},${c}`
  const onStack = new Set(step.stack.map(([r, c]) => key(r, c)))
  const isActive = (r, c) => step.active && step.active[0] === r && step.active[1] === c
  const isNeighbor = (r, c) => step.neighbor && step.neighbor[0] === r && step.neighbor[1] === c
  const isBest = (r, c) => step.bestCell && step.bestCell[0] === r && step.bestCell[1] === c

  const cellClass = (r, c) => ['oled-cell',
    isActive(r, c) ? 'oled-cell--active' : '',
    isNeighbor(r, c) ? 'oled-cell--neighbor' : '',
    onStack.has(key(r, c)) && !isActive(r, c) ? 'oled-cell--stack' : '',
    isBest(r, c) && step.phase !== 'enter' ? 'oled-cell--best' : '',
  ].filter(Boolean).join(' ')

  return <div className="oled-scene">
    <div className="oled-grids">
      <section aria-label="Input matrix">
        <h4>Input values</h4>
        <div className="oled-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {matrix.map((row, r) => row.map((value, c) => <div key={key(r, c)} className={cellClass(r, c)}>{value}</div>))}
        </div>
      </section>
      <section aria-label="Memo grid">
        <h4>Memo (longest path from each cell)</h4>
        <div className="oled-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {step.memo.map((row, r) => row.map((value, c) => <div key={key(r, c)} className={`${cellClass(r, c)}${value ? ' oled-cell--known' : ''}`}>
            {value || '?'}
          </div>))}
        </div>
      </section>
    </div>
    <div className="oled-stats">
      <span>Global best <b>{step.best}</b></span>
      <span>Active cell <b>{step.active ? `(${step.active[0]},${step.active[1]})` : '—'}</b></span>
      <span>Recursion depth <b>{step.stack.length}</b></span>
    </div>
    <p className="oled-note">{step.message}</p>
    <style>{`
      .oled-scene{display:flex;flex-direction:column;gap:12px}
      .oled-scene h4{margin:0 0 6px;font-size:12px}
      .oled-grids{display:flex;gap:16px;flex-wrap:wrap}
      .oled-grids section{flex:1 1 180px;min-width:0}
      .oled-grid{display:grid;gap:4px}
      .oled-cell{padding:6px 2px;text-align:center;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:13px;background:var(--surface)}
      .oled-cell--known{background:#ecfccb;color:#0f172a;}
      .oled-cell--stack{border:2px dashed #7c3aed}
      .oled-cell--neighbor{border:2px solid #0ea5e9;background:#e0f2fe;color:#0f172a;}
      .oled-cell--active{border:2px solid #d97706;background:#fef3c7;color:#0f172a;}
      .oled-cell--best{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .oled-stats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}
      .oled-note{margin:0;font-size:12px}
    `}</style>
  </div>
}
