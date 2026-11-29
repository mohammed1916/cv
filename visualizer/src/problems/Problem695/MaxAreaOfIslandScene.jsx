// Unique scene for Problem 695: the grid coloured by island, the scan cell, the live DFS path and island areas.
// It reads only the frame it is given, so seeking backward needs no history.
const PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f43f5e', '#84cc16']

export default function MaxAreaOfIslandScene({ run, step }) {
  const grid = run.input
  const cols = grid[0].length
  const pathKeys = new Set(step.path.map(([r, c]) => `${r},${c}`))
  const [scanR, scanC] = step.cell ?? []
  return <div className="mai-scene">
    <section aria-label="Grid">
      <h4>Grid (land 1, water 0)</h4>
      <div className="mai-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {grid.flatMap((row, r) => row.map((cell, c) => {
          const id = step.ids[r * cols + c]
          const visited = id >= 0
          const isScan = scanR === r && scanC === c
          const isDfs = step.phase === 'visit' && step.cell?.[0] === r && step.cell?.[1] === c
          const onPath = pathKeys.has(`${r},${c}`)
          const cls = ['mai-cell', cell === 0 ? 'mai-water' : 'mai-land', visited ? 'mai-visited' : '', isScan ? 'mai-scan' : '', isDfs ? 'mai-dfs' : '', onPath ? 'mai-path' : ''].join(' ')
          return <div key={`${r}-${c}`} className={cls} title={`(${r}, ${c})`}
            style={visited && cell === 1 ? { background: PALETTE[id % PALETTE.length], color: '#fff' } : undefined}>
            {cell}
          </div>
        }))}
      </div>
      <p className="mai-legend">Scan cell is outlined. DFS current cell is bold. Coloured cells belong to a visited island.</p>
    </section>
    <section aria-label="Island areas">
      <h4>Islands found: {step.areas.length} · maxArea {step.maxArea}</h4>
      <div className="mai-areas">
        {step.areas.length === 0 ? <span className="mai-empty">none yet</span>
          : step.areas.map((area, id) => <span key={id} className="mai-area" style={{ borderColor: PALETTE[id % PALETTE.length] }}>
            Island {id}: area {area}{area === step.maxArea ? ' (max)' : ''}
          </span>)}
      </div>
    </section>
    <section aria-label="Recursion path">
      <h4>DFS recursion path</h4>
      <div className="mai-path">
        {step.path.length === 0 ? <span className="mai-empty">not inside dfs</span>
          : step.path.map(([r, c], index) => <span key={`${index}-${r}-${c}`} className="mai-step">({r}, {c})</span>)}
      </div>
    </section>
    <style>{`
      .mai-scene{display:flex;flex-direction:column;gap:12px;min-width:0;max-width:100%}
      .mai-scene h4{margin:0 0 6px;font-size:12px}
      .mai-grid{display:grid;gap:3px;width:100%;max-width:100%;min-width:0}
      .mai-cell{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:4px;font-size:12px;font-family:monospace;border:1px solid var(--border)}
      .mai-water{background:var(--tint-grey-water-bg);color:var(--tint-grey-water-ink)}
      .mai-land{background:#fef3c7;color:#78350f;font-weight:700}
      .mai-visited{opacity:1}
      .mai-path{box-shadow:inset 0 0 0 2px #0ea5e9}
      .mai-scan{outline:2px solid #f59e0b;outline-offset:1px}
      .mai-dfs{transform:scale(1.12);font-weight:800;box-shadow:0 0 10px rgba(59,130,246,.8)}
      .mai-legend,.mai-empty{margin:4px 0 0;font-size:11px;color:var(--text-muted)}
      .mai-areas,.mai-path{display:flex;flex-wrap:wrap;gap:6px}
      .mai-area{border:2px solid;border-radius:6px;padding:4px 8px;font-size:12px}
      .mai-step{border:1px solid #0ea5e9;border-radius:4px;padding:2px 6px;font-family:monospace;font-size:12px;background:var(--tint-sky-bg);color:var(--tint-sky-ink)}
      @media (max-width:480px){.mai-cell{font-size:10px;min-width:0;overflow:hidden}.mai-area,.mai-step{font-size:11px;padding:3px 6px;max-width:100%;overflow-wrap:anywhere}.mai-areas,.mai-path{max-width:100%}}
    `}</style>
  </div>
}
