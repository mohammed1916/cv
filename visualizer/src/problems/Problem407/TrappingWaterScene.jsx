// Unique scene for Trapping Rain Water II: the elevation grid with water surface, the
// frontier heap, and the cell being expanded. It reads only run and step; grid cells show
// the height, the water depth, and visited/current/neighbour states in text as well as colour.
export default function TrappingWaterScene({ run, step }) {
  const grid = run.input
  const m = grid.length
  const n = grid[0].length
  const cellSize = Math.max(26, Math.min(44, Math.floor(480 / Math.max(m, n))))
  const isCurrent = (r, c) => step.current && step.current.r === r && step.current.c === c
  const isNeighbour = (r, c) => step.neighbour && step.neighbour.r === r && step.neighbour.c === c

  return <div className="trap-scene">
    <section aria-label="Elevation map">
      <h4>Elevation map (height, with water depth in blue when filled)</h4>
      <div className="trap-grid-wrap">
        <div className="trap-grid" style={{ gridTemplateColumns: `repeat(${n}, ${cellSize}px)` }}>
          {grid.flatMap((row, r) => row.map((height, c) => {
            const level = step.surface[r][c]
            const depth = level != null && level > height ? level - height : 0
            const border = r === 0 || r === m - 1 || c === 0 || c === n - 1
            const classes = ['trap-cell']
            if (border) classes.push('trap-cell--border')
            if (step.visited[r][c]) classes.push('trap-cell--visited')
            if (isCurrent(r, c)) classes.push('trap-cell--current')
            if (isNeighbour(r, c)) classes.push('trap-cell--neighbour')
            return <div key={`${r}-${c}`} className={classes.join(' ')} style={{ width: cellSize, height: cellSize }}
              title={`(${r}, ${c}) height ${height}${depth ? `, water ${depth}` : ''}`}>
              <span>{height}</span>
              {depth > 0 && <small>+{depth}</small>}
            </div>
          }))}
        </div>
      </div>
      <p className="trap-note">Border cells are seeded first. Cells marked with a dashed outline are visited; the orange one is being expanded; the green one is the neighbour being examined.</p>
    </section>

    <section aria-label="Frontier heap">
      <h4>Frontier heap, lowest first ({step.heap.length} cells)</h4>
      <div className="trap-heap">
        {step.heap.length === 0 ? <span className="trap-empty">empty</span>
          : step.heap.slice(0, 12).map(item => <span key={`${item.r}-${item.c}`} className="trap-chip">({item.r},{item.c}) L{item.level}</span>)}
        {step.heap.length > 12 && <span className="trap-empty">and {step.heap.length - 12} more</span>}
      </div>
    </section>

    <section aria-label="Running total">
      <h4>Water so far: {step.water}</h4>
      <p className="trap-line">{step.message}</p>
    </section>

    <style>{`
      .trap-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .trap-scene h4{margin:0 0 6px;font-size:12px}
      .trap-grid-wrap{overflow:auto;max-width:100%}
      .trap-grid{display:grid;gap:2px;width:max-content}
      .trap-cell{display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2);color:var(--text);font-size:11px;font-weight:700;position:relative}
      .trap-cell small{font-size:9px;color:#1d4ed8;font-weight:800}
      .trap-cell--border{background:#f3f4f6;color:#0f172a;}
      .trap-cell--visited{border-style:dashed;border-color:#64748b}
      .trap-cell--current{border:2px solid #ea580c;background:#ffedd5;color:#0f172a;}
      .trap-cell--neighbour{border:2px solid #16a34a;background:#dcfce7;color:#0f172a;}
      .trap-note,.trap-line{margin:6px 0 0;color:var(--text-muted);font-size:12px}
      .trap-heap{display:flex;gap:6px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:6px;background:var(--surface)}
      .trap-chip{padding:3px 8px;border:1px solid #3b82f6;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-family:monospace;font-size:12px}
      .trap-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
