// Unique scene for Problem 488: the ball row with the inserted gap and the run being removed,
// the hand still to play, and the insertion path that led to this state.
// Colors always carry a letter, so the state is readable without color.
const COLORS = { R: '#ef4444', Y: '#facc15', B: '#3b82f6', G: '#22c55e', W: '#e5e7eb' }

export default function ZumaScene({ run, step }) {
  const handStart = run.input.hand
  const remaining = step.balls ?? ''
  const rowBalls = [...(step.row ?? '')]
  const insertedAt = step.phase === 'choose' ? step.position : null
  const removed = step.phase === 'collapse' && step.removed ? step.removed : null

  return <div className="zu-scene">
    <section aria-label="Board row">
      <h4>Board row {step.phase === 'collapse' ? '(removing a run)' : ''}</h4>
      {rowBalls.length === 0
        ? <span className="zu-empty">empty: the board is cleared</span>
        : <div className="zu-row">
          {rowBalls.map((color, index) => {
            const isRemoved = removed && index >= removed.start && index < removed.end
            const isNew = insertedAt === index
            return <span key={index}
              className={`zu-ball${isRemoved ? ' zu-ball--removed' : ''}${isNew ? ' zu-ball--new' : ''}`}
              style={{ background: COLORS[color] ?? '#e5e7eb' }}>
              {color}
            </span>
          })}
        </div>}
      {step.phase === 'choose' && <p className="zu-note">Inserted ball highlighted. Gap {step.position} is before ball {step.position}.</p>}
    </section>

    <section aria-label="Hand">
      <h4>Hand: {remaining.length} left of {handStart.length}</h4>
      <div className="zu-row">
        {(() => {
          // Count what is still in hand; the first matching balls of each color are the unused ones.
          const available = {}
          for (const color of remaining) available[color] = (available[color] ?? 0) + 1
          return [...handStart].map((color, index) => {
            const unused = available[color] > 0
            if (unused) available[color] -= 1
            return <span key={index} className={`zu-ball zu-ball--hand${unused ? '' : ' zu-ball--used'}`}
              style={{ background: COLORS[color] ?? '#e5e7eb' }}>{color}</span>
          })
        })()}
      </div>
      <p className="zu-note">Used balls are struck out. Remaining (sorted): {remaining || 'none'}.</p>
    </section>

    <section aria-label="Insertions on this path">
      <h4>Insertions that led here</h4>
      <div className="zu-path">
        {step.path.length === 0 ? <span className="zu-empty">none (top level)</span>
          : step.path.map((move, index) => <span key={index} className="zu-move">
            #{index + 1}: {move.color} at gap {move.position}
          </span>)}
      </div>
    </section>

    <section aria-label="Search progress">
      <h4>Search</h4>
      <p className="zu-note">
        Best so far: {step.best === null || step.best === undefined ? 'none yet' : step.best}
        {' · '}Solved states remembered: {step.memoSize}
        {step.value !== null && step.value !== undefined ? ` · value = ${step.value}` : ''}
      </p>
    </section>

    <style>{`
      .zu-scene{display:flex;flex-direction:column;gap:12px}
      .zu-scene h4{margin:0 0 6px;font-size:12px}
      .zu-row{display:flex;gap:4px;flex-wrap:wrap;min-height:34px}
      .zu-ball{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;border:2px solid #374151;font-weight:700;font-size:12px;color:#111827}
      .zu-ball--new{outline:3px solid #f97316;outline-offset:1px}
      .zu-ball--removed{opacity:.4;border-style:dashed;text-decoration:line-through}
      .zu-ball--hand{border-color:#6b7280}
      .zu-ball--used{opacity:.3;text-decoration:line-through}
      .zu-note{margin:6px 0 0;font-size:12px;opacity:.85}
      .zu-empty{font-size:12px;opacity:.7}
      .zu-path{display:flex;gap:6px;flex-wrap:wrap}
      .zu-move{padding:3px 8px;border-radius:4px;background:#ffedd5;color:#7c2d12;font-size:12px}
    `}</style>
  </div>
}
