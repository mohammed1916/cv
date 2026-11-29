// Unique scene for Problem 390: the row of remaining numbers, the removed numbers of the current round,
// and the head/step pair that tracks the survivor. Above the visual limit the row is not drawn.
// It reads only the frame it is given, so seeking backward needs no history.
import { VISUAL_LIMIT } from './algorithm'

export default function EliminationRowScene({ run, step }) {
  const removed = new Set(step.removed ?? [])
  const drawn = step.row !== null
  return <div className="er-scene">
    <section aria-label="Elimination state">
      <h4>Round {step.round || 0}</h4>
      <div className="er-stats">
        <span>direction <b>{step.left ? 'left to right' : 'right to left'}</b></span>
        <span>remaining <b>{step.remaining}</b></span>
        <span>head <b>{step.head}</b></span>
        <span>step <b>{step.step}</b></span>
      </div>
    </section>
    <section aria-label="Remaining numbers">
      <h4>Remaining numbers {drawn ? `(${step.row.length})` : ''}</h4>
      {drawn ? <div className="er-row">
        {step.row.length === 0 ? <span className="er-empty">none</span>
          : step.row.map((value, index) => <span key={`${index}-${value}`}
            className={`er-cell${step.row.length === 1 ? ' er-cell--survivor' : ''}${step.phase === 'eliminate' && removed.has(value) ? ' er-cell--gone' : ''}`}>{value}</span>)}
      </div>
        : <p className="er-note">The row is drawn only for n up to {VISUAL_LIMIT}. The head and step still track the survivor for larger n.</p>}
    </section>
    {step.removed && <section aria-label="Removed this round">
      <h4>Removed this round ({step.removed.length})</h4>
      <div className="er-row">
        {step.removed.length === 0 ? <span className="er-empty">none</span>
          : step.removed.map((value, index) => <span key={`${index}-${value}`} className="er-cell er-cell--gone">{value}</span>)}
      </div>
    </section>}
    {step.moved !== null && <p className="er-note">{step.moved ? 'The head moved: the first number is gone from this side.' : 'The head stayed: the first number survives this round.'}</p>}
    <style>{`
      .er-scene{display:flex;flex-direction:column;gap:12px}
      .er-scene h4{margin:0 0 6px;font-size:12px}
      .er-stats{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;padding:8px;border-radius:4px;background:var(--surface)}
      .er-stats b{font-size:14px}
      .er-row{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface2)}
      .er-cell{padding:5px 8px;border-radius:4px;border:1px solid #86efac;background:#f0fdf4;color:#15803d;font-size:12px;font-weight:700}
      .er-cell--gone{border:1px solid #fca5a5;background:#fee2e2;color:#991b1b;text-decoration:line-through}
      .er-cell--survivor{border:2px solid #10b981;background:#dcfce7;color:#0f172a;}
      .er-empty,.er-note{font-size:12px;color:var(--text-muted);margin:0}
    `}</style>
  </div>
}
