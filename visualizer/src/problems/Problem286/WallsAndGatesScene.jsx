// Unique scene for Problem 286: the grid as a map, the BFS queue and the cell being expanded.
// It reads only the frame it is given, so seeking backward needs no history.
const label = value => (value === -1 ? 'W' : value === 0 ? 'G' : value === 2147483647 ? '∞' : String(value))

export default function WallsAndGatesScene({ step }) {
  const [activeRow, activeCol] = step.active ?? []
  const [neighbourRow, neighbourCol] = step.neighbour ?? []
  return <div className="wg-scene">
    <p className="wg-legend"><span className="wg-chip wg-chip--wall">W wall</span><span className="wg-chip wg-chip--gate">G gate</span><span className="wg-chip wg-chip--open">∞ empty room (not reached yet)</span></p>
    <div className="wg-grid" role="img" aria-label="Rooms grid">
      {step.rooms.map((row, r) => <div key={r} className="wg-row">
        {row.map((value, c) => {
          const isActive = r === activeRow && c === activeCol
          const isNeighbour = r === neighbourRow && c === neighbourCol
          const kind = value === -1 ? 'wall' : value === 0 ? 'gate' : value === 2147483647 ? 'open' : 'set'
          const className = ['wg-cell', `wg-cell--${kind}`, isActive ? 'wg-cell--active' : '', isNeighbour ? 'wg-cell--neighbour' : ''].filter(Boolean).join(' ')
          return <span key={c} className={className}>{label(value)}{isActive && <small>front</small>}{isNeighbour && <small>look</small>}</span>
        })}
      </div>)}
    </div>
    <div className="wg-queue" aria-label="Queue">
      <span className="wg-queue-title">Queue (front first)</span>
      {step.queue.length === 0 ? <span className="wg-empty">empty</span>
        : step.queue.map(([r, c], index) => <span key={`${r}-${c}-${index}`} className={index === 0 ? 'wg-q wg-q--front' : 'wg-q'}>({r}, {c})</span>)}
    </div>
    <style>{`
      .wg-scene{display:flex;flex-direction:column;gap:10px}
      .wg-legend{margin:0;display:flex;gap:6px;flex-wrap:wrap;font-size:12px}
      .wg-chip{padding:2px 8px;border-radius:999px;border:1px solid var(--border)}
      .wg-chip--wall{background:var(--tint-charcoal-bg);color:var(--tint-charcoal-ink)}
      .wg-chip--gate{background:var(--tint-amber-bg);color:var(--tint-amber-ink);}
      .wg-scene{max-width:100%;min-width:0}
      .wg-grid{display:flex;flex-direction:column;gap:4px;align-items:flex-start;max-width:100%;overflow-x:auto}
      .wg-row{display:flex;gap:4px;width:max-content}
      .wg-queue{max-width:100%}
      .wg-q{overflow-wrap:anywhere}
      @media (max-width:420px){
        .wg-scene{gap:8px}
        .wg-cell{width:38px;height:34px;font-size:12px}
        .wg-cell small{font-size:8px}
        .wg-row{gap:3px}
        .wg-grid{gap:3px}
        .wg-queue{font-size:11px;gap:4px}
      }
      .wg-cell{width:46px;height:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:6px;border:1px solid var(--border);font-weight:700;font-size:13px;background:var(--surface)}
      .wg-cell small{font-size:9px;font-weight:600;color:var(--text-muted)}
      .wg-cell--wall{background:var(--tint-charcoal-bg);color:var(--tint-charcoal-ink)}
      .wg-cell--gate{background:var(--tint-amber-deep-bg);color:var(--tint-amber-deep-ink)}
      .wg-cell--open{color:var(--text-muted)}
      .wg-cell--set{background:var(--tint-sky-bg);color:var(--tint-sky-ink)}
      .wg-cell--active{outline:3px solid #2563eb;outline-offset:1px}
      .wg-cell--neighbour{outline:2px dashed #f59e0b;outline-offset:1px}
      .wg-queue{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px;min-height:28px}
      .wg-queue-title{font-weight:700;margin-right:4px}
      .wg-q{padding:2px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface)}
      .wg-q--front{border:2px solid #2563eb;font-weight:700}
      .wg-empty{color:var(--text-muted)}
    `}</style>
  </div>
}
