// Unique scene for Problem 174: the dungeon rooms beside the dp table being filled from the exit.
// Each frame carries a full table copy, so seeking backward needs no history.
function cellClass(frame, r, c) {
  if (!frame.cell) return ''
  const [cr, cc] = frame.cell
  if (cr === r && cc === c) return ' is-current'
  if (frame.phase !== 'init' && ((cr + 1 === r && cc === c) || (cr === r && cc + 1 === c))) return ' is-neighbour'
  return ''
}

export default function DungeonGameScene({ run, step }) {
  const grid = run.input
  const R = grid.length
  const C = grid[0].length
  const text = value => (Number.isFinite(value) ? String(value) : '∞')
  return <div className="dg-scene">
    <p className="dg-message" role="status">{step.message}</p>
    <div className="dg-tables">
      <section aria-label="Dungeon rooms">
        <h4>Rooms (+ heals, − damages)</h4>
        <div className="dg-grid" style={{ gridTemplateColumns: `repeat(${C}, minmax(34px, 1fr))` }}>
          {grid.flatMap((row, r) => row.map((value, c) => (
            <span key={`g${r}-${c}`} className={`dg-cell ${value < 0 ? 'is-damage' : value > 0 ? 'is-heal' : 'is-neutral'}${cellClass(step, r, c)}`}>
              {value > 0 ? `+${value}` : value}
            </span>
          )))}
        </div>
      </section>
      <section aria-label="Least health needed">
        <h4>dp: least health on entry</h4>
        <div className="dg-grid" style={{ gridTemplateColumns: `repeat(${C + 1}, minmax(34px, 1fr))` }}>
          {step.dp.flatMap((row, r) => row.map((value, c) => {
            const exit = r === R || c === C
            const written = Number.isFinite(value)
            return <span key={`d${r}-${c}`} className={`dg-cell dg-dp${exit ? ' is-sentinel' : written ? ' is-written' : ' is-pending'}${r < R && c < C ? cellClass(step, r, c) : ''}`}>
              {r < R && c < C ? text(value) : exit ? (Number.isFinite(value) ? value : '·') : ''}
            </span>
          }))}
        </div>
        <p className="dg-note">Grey cells are not yet filled. The outer row and column hold the exit sentinels.</p>
      </section>
    </div>
    {step.cell && step.phase !== 'init' && step.phase !== 'done' && <p className="dg-calc" aria-label="Current calculation">
      Room value {step.value}; below {text(step.below)}; right {text(step.right)}; need {text(step.need)}.
    </p>}
    <style>{`
      .dg-scene{display:flex;flex-direction:column;gap:10px}
      .dg-scene h4{margin:0 0 6px;font-size:12px}
      .dg-message{margin:0;font-size:13px;font-weight:600}
      .dg-tables{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
      .dg-grid{display:grid;gap:4px}
      .dg-cell{display:flex;align-items:center;justify-content:center;min-height:34px;border:1px solid var(--border);border-radius:4px;font-size:12px;font-weight:700;background:var(--surface);color:var(--text)}
      .dg-cell.is-damage{background:#fee2e2;color:#991b1b}
      .dg-cell.is-heal{background:#dcfce7;color:#166534}
      .dg-cell.is-neutral{background:#f3f4f6;color:#374151}
      .dg-dp.is-pending{background:transparent;color:var(--text-muted);border-style:dashed;font-weight:400}
      .dg-dp.is-written{background:#dbeafe;color:#1e3a8a}
      .dg-dp.is-sentinel{background:#f3f4f6;color:#374151}
      .dg-cell.is-current{outline:3px solid #f59e0b;outline-offset:1px}
      .dg-cell.is-neighbour{box-shadow:inset 0 0 0 2px #0ea5e9}
      .dg-note,.dg-calc{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
