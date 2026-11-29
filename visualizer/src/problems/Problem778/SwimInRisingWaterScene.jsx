// Unique scene for Problem 778: the height grid shaded against the current time t, the BFS
// frontier and visited set, and the binary-search bounds. It reads only the frame it is given.
export default function SwimInRisingWaterScene({ run, step }) {
  const grid = run.input
  const n = grid.length
  const size = Math.min(44, Math.floor(300 / n))
  const visited = new Set(step.visited.map(([r, c]) => `${r},${c}`))
  const queued = new Set(step.queue.map(([r, c]) => `${r},${c}`))
  const sameCell = (cell, r, c) => cell !== null && cell[0] === r && cell[1] === c
  const mid = step.mid
  return <div className="sw-scene">
    <section aria-label="Height grid">
      <h4>Heights, shaded against t = {mid === null ? '—' : mid}</h4>
      <div className="sw-grid" style={{ gridTemplateColumns: `repeat(${n}, ${size}px)` }}>
        {grid.flatMap((row, r) => row.map((height, c) => {
          const key = `${r},${c}`
          const classes = ['sw-cell']
          if (mid !== null) classes.push(height <= mid ? 'sw-cell--pass' : 'sw-cell--high')
          if (visited.has(key)) classes.push('sw-cell--visited')
          if (queued.has(key)) classes.push('sw-cell--queued')
          if (sameCell(step.current, r, c)) classes.push('sw-cell--current')
          if (sameCell(step.candidate, r, c)) classes.push('sw-cell--candidate')
          const tag = r === 0 && c === 0 ? 'S' : r === n - 1 && c === n - 1 ? 'T' : ''
          return <div key={key} className={classes.join(' ')} style={{ width: size, height: size }}>
            <b>{height}</b>{tag && <small>{tag}</small>}
          </div>
        }))}
      </div>
      <p className="sw-legend">Teal: height at most t. Orange: above t. Outlined: visited. Ring: dequeued cell. Dashed: neighbour being checked. S and T mark the start and target.</p>
    </section>
    <section aria-label="Binary search bounds" className="sw-metrics">
      <div><span>lo</span><strong>{step.lo}</strong></div>
      <div><span>hi</span><strong>{step.hi}</strong></div>
      <div><span>mid (t)</span><strong>{mid === null ? '—' : mid}</strong></div>
      <div><span>route found</span><strong>{step.verdict === null ? '—' : step.verdict ? 'yes' : 'no'}</strong></div>
    </section>
    <section aria-label="BFS queue">
      <h4>BFS queue (front first)</h4>
      <div className="sw-chips">{step.queue.length === 0 ? <span className="sw-empty">empty</span>
        : step.queue.map(([r, c], index) => <span key={`${index}-${r}-${c}`} className="sw-chip">({r},{c})</span>)}</div>
    </section>
    <style>{`
      .sw-scene{display:flex;flex-direction:column;gap:12px}
      .sw-scene h4{margin:0 0 6px;font-size:12px}
      .sw-grid{display:grid;gap:4px}
      .sw-cell{position:relative;display:flex;align-items:center;justify-content:center;flex-direction:column;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-size:12px}
      .sw-cell small{position:absolute;bottom:1px;right:3px;font-size:9px;font-weight:700}
      .sw-cell--pass{background:#94e2d5;color:#0f172a;}
      .sw-cell--high{background:#f5a97f;color:#0f172a;}
      .sw-cell--visited{outline:2px solid #0f766e;outline-offset:-2px}
      .sw-cell--queued{box-shadow:inset 0 0 0 3px #fbbf24}
      .sw-cell--current{box-shadow:0 0 0 3px #2563eb}
      .sw-cell--candidate{outline:2px dashed #7c3aed;outline-offset:1px}
      .sw-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .sw-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;font-size:12px}
      .sw-metrics div{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .sw-metrics span{display:block;font-size:10px;color:var(--text-muted)}
      .sw-chips{display:flex;flex-wrap:wrap;gap:4px;min-height:24px}
      .sw-chip{padding:3px 7px;border:1px solid #0f766e;border-radius:4px;font-size:11px;font-family:monospace;background:#ccfbf1;color:#0f172a;}
      .sw-empty{font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
