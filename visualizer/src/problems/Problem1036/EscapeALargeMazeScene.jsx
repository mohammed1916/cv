const VIEW = 15

// Unique scene for Problem 1036: a 15 x 15 window of the huge grid around the active BFS cell.
// It reads only the frame it is given. The window is a visual limit; the verdict uses the full bounded search.
export default function EscapeALargeMazeScene({ run, step }) {
  const { blocked, source, target } = run.input
  const snap = step.snapshot ?? {}
  const walls = new Set(blocked.map(([r, c]) => `${r},${c}`))
  const centre = snap.current ?? source
  const x0 = snap.view?.x0 ?? Math.max(0, Math.min(1000000 - VIEW, centre[0] - 7))
  const y0 = snap.view?.y0 ?? Math.max(0, Math.min(1000000 - VIEW, centre[1] - 7))
  const visited = new Set((snap.view?.visited ?? []).map(([r, c]) => `${r},${c}`))
  const cells = []
  for (let r = x0; r < x0 + VIEW; r++) {
    for (let c = y0; c < y0 + VIEW; c++) {
      const k = `${r},${c}`
      let kind = 'empty'
      if (visited.has(k)) kind = 'visited'
      if (walls.has(k)) kind = 'blocked'
      if (r === source[0] && c === source[1]) kind = 'source'
      if (r === target[0] && c === target[1]) kind = 'target'
      if (snap.current && snap.current[0] === r && snap.current[1] === c) kind = 'current'
      cells.push(<div key={k} className={`mz-cell mz-${kind}`} title={`row ${r}, column ${c}: ${kind}`}>
        {kind === 'source' ? 'S' : kind === 'target' ? 'T' : kind === 'current' ? '●' : ''}
      </div>)
    }
  }
  const limit = snap.limit
  return <div className="mz-scene">
    <div className="mz-viewport" role="img" aria-label={`15 by 15 local window, rows ${x0} to ${x0 + VIEW - 1}, columns ${y0} to ${y0 + VIEW - 1}`}>
      {cells}
    </div>
    <p className="mz-note">Window rows {x0}–{x0 + VIEW - 1}, columns {y0}–{y0 + VIEW - 1} of a 1,000,000 × 1,000,000 grid. The window is a visual limit.</p>
    <div className="mz-legend">
      <span><i className="mz-sw mz-source" />S source</span>
      <span><i className="mz-sw mz-target" />T target</span>
      <span><i className="mz-sw mz-blocked" />blocked</span>
      <span><i className="mz-sw mz-visited" />visited</span>
      <span><i className="mz-sw mz-current" />current</span>
    </div>
    <dl className="mz-stats">
      <div><dt>Blocked cells</dt><dd>{blocked.length}</dd></div>
      <div><dt>Enclosure bound</dt><dd>{typeof limit === 'number' ? limit : '–'}</dd></div>
      <div><dt>Cells seen in this search</dt><dd>{snap.seen ?? 0}</dd></div>
      <div><dt>Search status</dt><dd>{snap.status ?? step.phase}</dd></div>
    </dl>
    <style>{`
      .mz-scene{display:flex;flex-direction:column;gap:10px}
      .mz-viewport{display:grid;grid-template-columns:repeat(${VIEW},minmax(0,1fr));gap:1px;max-width:360px;width:100%;aspect-ratio:1;background:var(--border);border:1px solid var(--border)}
      .mz-cell{display:flex;align-items:center;justify-content:center;background:var(--surface);font-size:10px;font-weight:700;color:var(--text)}
      .mz-blocked{background:#374151;color:#f9fafb}
      .mz-visited{background:#bfdbfe;color:#0f172a;}
      .mz-source{background:#22c55e;color:#052e16}
      .mz-target{background:#f97316;color:#431407}
      .mz-current{background:#fbbf24;color:#111827}
      .mz-note{margin:0;font-size:12px;color:var(--text-muted)}
      .mz-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:12px}
      .mz-legend span{display:inline-flex;align-items:center;gap:4px}
      .mz-sw{display:inline-block;width:12px;height:12px;border-radius:2px;border:1px solid var(--border)}
      .mz-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:0}
      .mz-stats div{padding:6px;border:1px solid var(--border);border-radius:6px}
      .mz-stats dt{font-size:11px;color:var(--text-muted)}
      .mz-stats dd{margin:0;font-weight:700}
    `}</style>
  </div>
}
