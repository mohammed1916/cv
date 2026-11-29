// Unique scene for Problem 463: the full grid with the scan position, the visited region and a
// side ledger for the current land cell. The ledger is recomputed from the grid and the frame's
// (r, c), so the scene needs no history and can seek backward.
export default function Problem463Scene({ run, step }) {
  const grid = run.input
  const rows = grid.length
  const cols = grid[0].length
  const hasCell = step.r !== null && step.r !== undefined
  const r = hasCell ? step.r : -1
  const c = hasCell ? step.c : -1
  const isLand = hasCell && grid[r][c] === 1
  const upShared = isLand && r > 0 && grid[r - 1][c] === 1
  const leftShared = isLand && c > 0 && grid[r][c - 1] === 1
  const cell = Math.max(22, Math.min(44, Math.floor(300 / Math.max(cols, 1))))
  const visited = (rr, cc) => step.phase === 'done' || (hasCell && (rr < r || (rr === r && cc <= c)))

  return <div className="p463-scene">
    <section aria-label="Grid">
      <h4>Grid: land is filled, water is open</h4>
      <div className="p463-grid" style={{ gridTemplateColumns: `repeat(${cols}, ${cell}px)` }} role="grid" aria-label="Island grid">
        {grid.flatMap((row, rr) => row.map((value, cc) => {
          const current = rr === r && cc === c && step.phase !== 'done'
          const className = ['p463-cell', value === 1 ? 'p463-cell--land' : 'p463-cell--water',
            visited(rr, cc) ? 'p463-cell--visited' : '', current ? 'p463-cell--current' : ''].join(' ')
          return <div key={`${rr}-${cc}`} role="gridcell" className={className} style={{ width: cell, height: cell }}
            aria-label={`row ${rr}, column ${cc}, ${value === 1 ? 'land' : 'water'}`}>
            {value === 1 ? 'L' : ''}
          </div>
        }))}
      </div>
      <p className="p463-legend"><span className="p463-swatch p463-swatch--land" /> land <span className="p463-swatch p463-swatch--water" /> water <span className="p463-swatch p463-swatch--current" /> scan position</p>
    </section>

    <section aria-label="Side ledger">
      <h4>Sides for the current cell</h4>
      <div className="p463-ledger">
        {!isLand && hasCell && <span>(r {r}, c {c}) is water: no sides added.</span>}
        {!hasCell && <span>{step.phase === 'done' ? 'Scan complete.' : 'Start the scan at the top-left cell.'}</span>}
        {isLand && <>
          <span className="p463-entry p463-entry--add">+4 for the cell</span>
          <span className={`p463-entry${upShared ? ' p463-entry--remove' : ''}`}>{upShared ? '−2 shared with the land above' : 'above: water or edge, no removal'}</span>
          <span className={`p463-entry${leftShared ? ' p463-entry--remove' : ''}`}>{leftShared ? '−2 shared with the land to the left' : 'left: water or edge, no removal'}</span>
        </>}
      </div>
    </section>

    <div className="p463-tile">
      <span>Perimeter so far</span>
      <strong>{step.perimeter}</strong>
    </div>

    <style>{`
      .p463-scene{display:flex;flex-direction:column;gap:12px}
      .p463-scene h4{margin:0 0 6px;font-size:12px}
      .p463-grid{display:grid;gap:3px;width:max-content;max-width:100%;overflow:auto}
      .p463-cell{display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;font-size:11px;font-weight:700;background:#dbeafe;color:#1e40af;opacity:.55}
      .p463-cell--land{background:#10b981;border-color:#059669;color:#fff}
      .p463-cell--visited{opacity:1}
      .p463-cell--current{outline:3px solid #eab308;outline-offset:1px;opacity:1}
      .p463-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .p463-swatch{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--border)}
      .p463-swatch--land{background:#10b981}
      .p463-swatch--water{background:#dbeafe;color:#0f172a;}
      .p463-swatch--current{background:#fef08a;border-color:#eab308;color:#0f172a;}
      .p463-ledger{display:flex;flex-direction:column;gap:4px;font-size:12px}
      .p463-entry{padding:4px 8px;border-radius:4px;border:1px solid #86efac;background:#f0fdf4;color:#166534}
      .p463-entry--add{border-color:#0ea5e9;background:#e0f2fe;color:#0c4a6e}
      .p463-entry--remove{border-color:#f59e0b;background:#fef3c7;color:#92400e;font-weight:600}
      .p463-tile{padding:10px;border:1px solid #f87171;border-radius:6px;background:#fecdd3;display:flex;flex-direction:column;gap:4px;font-size:12px;max-width:220px;color:#0f172a;}
      .p463-tile strong{font-size:22px;font-family:monospace;color:#dc2626}
    `}</style>
  </div>
}
