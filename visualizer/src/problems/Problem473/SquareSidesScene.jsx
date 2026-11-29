// Unique scene for Problem 473: four side bars filled toward the target, with the sticks still
// waiting in longest-first order. Reads only the frame it is given.
export default function SquareSidesScene({ run, step }) {
  const target = step?.target ?? run.input.reduce((sum, value) => sum + value, 0) / 4
  const sides = step?.sides ?? [0, 0, 0, 0]
  const ordered = step?.ordered ?? run.input
  const placedCount = sides.reduce((sum, value) => sum + value, 0)
  const scale = Math.max(target, 1)
  return <div className="sq-scene">
    <section aria-label="Four sides">
      <h4>Sides (target {target} each)</h4>
      <div className="sq-sides">
        {sides.map((length, index) => {
          const active = step?.side === index
          const over = length > target
          return <div key={index} className={`sq-side${active ? ' sq-side--active' : ''}`}>
            <span className="sq-label">Side {index + 1}: {length} / {target}{length === target && target > 0 ? ' (full)' : ''}</span>
            <div className="sq-track">
              <div className={`sq-fill${length === target ? ' sq-fill--full' : ''}${over ? ' sq-fill--over' : ''}`} style={{ width: `${Math.min(100, (length / scale) * 100)}%` }} />
            </div>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Sticks">
      <h4>Sticks, longest first ({placedCount} of {run.input.reduce((a, b) => a + b, 0)} length placed)</h4>
      <div className="sq-sticks">
        {ordered.map((value, index) => {
          const current = step?.k === index
          const placed = step?.k !== null && step?.k !== undefined && index < step.k
          return <span key={index} className={`sq-stick${current ? ' sq-stick--current' : ''}${placed ? ' sq-stick--placed' : ''}`}>{value}{placed ? ' placed' : current ? ' now' : ''}</span>
        })}
      </div>
    </section>
    <section aria-label="Status">
      <p className="sq-note">{step?.message ?? ''}</p>
    </section>
    <style>{`
      .sq-scene{display:flex;flex-direction:column;gap:12px}
      .sq-scene h4{margin:0 0 6px;font-size:12px}
      .sq-sides{display:grid;grid-template-columns:1fr;gap:8px}
      .sq-side{padding:6px;border:1px solid var(--border);border-radius:6px}
      .sq-side--active{border:2px solid #0ea5e9}
      .sq-label{font-size:12px;font-family:monospace}
      .sq-track{height:12px;margin-top:4px;border-radius:3px;background:var(--surface2,#f3f4f6);overflow:hidden}
      .sq-fill{height:100%;background:#60a5fa}
      .sq-fill--full{background:#22c55e}
      .sq-fill--over{background:#ef4444}
      .sq-sticks{display:flex;flex-wrap:wrap;gap:6px}
      .sq-stick{padding:4px 8px;border:1px solid #94a3b8;border-radius:4px;font-family:monospace;font-size:12px}
      .sq-stick--placed{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .sq-stick--current{background:#fef08a;border:2px solid #eab308;color:#0f172a;}
      .sq-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
