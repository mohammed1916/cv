// Unique scene for Problem 19: the linked chain with a dummy node in front, the fast and slow
// pointers, the target node, and the result once it is unlinked. Reads only the frame it is given.
export default function RemoveNthNodeScene({ run, step }) {
  const length = step.values.length
  const positions = [-1, ...step.values.map((_, index) => index), length]
  const labelsAt = position => [
    step.fast === position ? 'fast' : null,
    step.slow === position ? 'slow' : null,
  ].filter(Boolean)

  return <div className="rnn-scene">
    <h4>Chain with a dummy node in front</h4>
    <p className="rnn-note">n = {step.n}. Target: position {step.target} from the front (value {step.values[step.target]}), counted from the end as node {step.n}.</p>
    <div className="rnn-chain" role="list" aria-label="Linked list nodes">
      {positions.map(position => {
        const isDummy = position === -1
        const isNull = position === length
        const isTarget = position === step.target && step.removed === null
        const isRemoved = position === step.removed
        const value = isDummy ? 'dummy' : isNull ? 'null' : step.values[position]
        return <div key={position} className="rnn-cell" role="listitem">
          <div className="rnn-marks">
            {labelsAt(position).map(label => <span key={label} className={`rnn-mark rnn-mark--${label}`}>{label}</span>)}
          </div>
          <div className={`rnn-node${isDummy ? ' rnn-node--dummy' : ''}${isNull ? ' rnn-node--null' : ''}${isTarget ? ' rnn-node--target' : ''}${isRemoved ? ' rnn-node--removed' : ''}`}>
            {value}
          </div>
          <div className="rnn-pos">{isDummy ? '-1' : isNull ? 'end' : position}</div>
          {isTarget && <div className="rnn-target-tag">target</div>}
        </div>
      })}
    </div>
    {step.result && <section aria-label="Result list">
      <h4>Result</h4>
      <div className="rnn-result">{step.result.length ? step.result.map((value, index) => <span key={index} className="rnn-result-node">{value}</span>) : <span className="rnn-empty">empty list</span>}</div>
    </section>}
    <style>{`
      .rnn-scene{display:flex;flex-direction:column;gap:12px}
      .rnn-scene h4{margin:0 0 4px;font-size:12px}
      .rnn-note{margin:0;font-size:12px;color:var(--text-muted)}
      .rnn-chain{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-start}
      .rnn-cell{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:44px;position:relative}
      .rnn-marks{display:flex;gap:2px;min-height:16px}
      .rnn-mark{font-size:10px;font-weight:700;padding:1px 4px;border-radius:3px;color:#fff}
      .rnn-mark--fast{background:#2563eb}
      .rnn-mark--slow{background:#16a34a}
      .rnn-node{min-width:38px;padding:6px 8px;text-align:center;border:1px solid var(--border);border-radius:6px;background:#f3f4f6;color:#111827;font-weight:700}
      .rnn-node--dummy{background:#e5e7eb;font-style:italic;font-weight:500;color:#0f172a;}
      .rnn-node--null{background:transparent;border-style:dashed;font-weight:500;color:var(--text-muted)}
      .rnn-node--target{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .rnn-node--removed{opacity:.35;text-decoration:line-through}
      .rnn-pos{font-size:10px;color:var(--text-muted)}
      .rnn-target-tag{font-size:10px;color:#b45309;font-weight:700}
      .rnn-result{display:flex;gap:6px;flex-wrap:wrap;min-height:32px;padding:6px;border-radius:4px;background:var(--surface)}
      .rnn-result-node{padding:6px 8px;border:1px solid #86efac;border-radius:6px;background:#f0fdf4;color:#15803d;font-weight:700}
      .rnn-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
