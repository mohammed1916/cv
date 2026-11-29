// Unique scene for Problem 994: the grid coloured by state, the current rotten cell and the
// neighbour being checked, the frontier queue, and the minute counter. It reads only the frame it is given.
const LABEL = ['empty', 'fresh', 'rotten']

export default function RottingOrangesScene({ run, step }) {
  const cols = run.input[0].length
  const sameCell = (cell, r, c) => cell !== null && cell[0] === r && cell[1] === c
  return <div className="ro-scene">
    <section aria-label="Grid by state">
      <h4>Grid (0 empty, 1 fresh, 2 rotten)</h4>
      <div className="ro-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {step.grid.flatMap((row, r) => row.map((cell, c) => {
          const classes = ['ro-cell', `ro-cell--${LABEL[cell]}`]
          if (sameCell(step.current, r, c)) classes.push('ro-cell--current')
          if (sameCell(step.neighbor, r, c)) classes.push(step.valid ? 'ro-cell--target' : 'ro-cell--checked')
          return <div key={`${r}-${c}`} className={classes.join(' ')} title={`${LABEL[cell]} at (${r}, ${c})`}>
            <span>{cell}</span><small>{r},{c}</small>
          </div>
        }))}
      </div>
      <p className="ro-legend">Ring: rotten cell being expanded. Dashed: neighbour checked. Green: fresh neighbour that rots now.</p>
    </section>
    <section aria-label="Frontier state" className="ro-metrics">
      <div><span>minute</span><strong>{step.minutes}</strong></div>
      <div><span>fresh left</span><strong>{step.fresh}</strong></div>
      <div><span>frontier</span><strong>{step.queue.length}</strong></div>
    </section>
    <section aria-label="Queue of rotten cells">
      <h4>Queue (front first)</h4>
      <div className="ro-chips">{step.queue.length === 0 ? <span className="ro-empty">empty</span>
        : step.queue.map(([r, c], index) => <span key={`${index}-${r}-${c}`} className="ro-chip">({r},{c})</span>)}</div>
    </section>
    {step.phase === 'done' && <div className={`ro-result ${step.fresh === 0 ? 'ro-result--ok' : 'ro-result--bad'}`}>
      {step.fresh === 0 ? `Return ${step.minutes}` : 'Return -1'}
    </div>}
    <style>{`
      .ro-scene{display:flex;flex-direction:column;gap:12px}
      .ro-scene h4{margin:0 0 6px;font-size:12px}
      .ro-grid{display:grid;gap:4px}
      .ro-cell{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:38px;border:1px solid var(--border);border-radius:4px;font-size:13px;font-weight:700}
      .ro-cell small{font-size:8px;font-weight:400;color:var(--text-muted)}
      .ro-cell--empty{background:var(--surface2);color:var(--text-muted)}
      .ro-cell--fresh{background:#fef9c3;color:#713f12}
      .ro-cell--rotten{background:#fdba74;color:#7c2d12}
      .ro-cell--current{box-shadow:0 0 0 3px #2563eb}
      .ro-cell--checked{outline:2px dashed #7c3aed;outline-offset:1px}
      .ro-cell--target{outline:2px solid #15803d;outline-offset:1px}
      .ro-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .ro-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;font-size:12px}
      .ro-metrics div{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .ro-metrics span{display:block;font-size:10px;color:var(--text-muted)}
      .ro-chips{display:flex;flex-wrap:wrap;gap:4px;min-height:24px}
      .ro-chip{padding:3px 7px;border:1px solid #c2410c;border-radius:4px;font-size:11px;font-family:monospace;background:#ffedd5;color:#0f172a;}
      .ro-empty{font-size:11px;color:var(--text-muted)}
      .ro-result{padding:8px;border-radius:6px;font-weight:700;font-size:12px;text-align:center}
      .ro-result--ok{background:#dcfce7;color:#15803d}
      .ro-result--bad{background:#fee2e2;color:#991b1b}
    `}</style>
  </div>
}
