// Unique scene for Problem 263: the value shrinking as each allowed factor is divided out, with the
// factor currently being tried and the leftover prime that decides the answer. It reads only the frame it is given.
const FACTORS = [2, 3, 5]

export default function UglyNumberScene({ run, step }) {
  const start = run.input
  const rejected = step.phase === 'reject'
  const currentFactorIndex = step.factor == null ? -1 : FACTORS.indexOf(step.factor)
  // The trail is the start value plus each divide frame reached so far.
  const upto = run.frames.indexOf(step)
  const trail = start > 0 ? [start, ...run.frames.slice(0, upto + 1).filter(frame => frame.phase === 'divide').map(frame => frame.value)] : []
  return <div className="ug-scene">
    <section aria-label="Allowed factors">
      <h4>Allowed factors</h4>
      <div className="ug-factors">
        {FACTORS.map((factor, index) => <span key={factor} className={`ug-factor${index === currentFactorIndex ? ' ug-factor--current' : ''}`}>÷ {factor}</span>)}
      </div>
    </section>
    <section aria-label="Current value">
      <h4>Current value</h4>
      <div className={`ug-value${rejected ? ' ug-value--no' : ''}`}>{step.value}</div>
      <p className="ug-note">
        {rejected ? 'Not positive: the answer is false.'
          : step.factor != null ? `Testing factor ${step.factor}.`
          : step.phase === 'done' ? (step.output ? 'Reduced to 1: ugly.' : `Left over ${step.value}: not ugly.`)
          : 'Start.'}
      </p>
    </section>
    {!rejected && <section aria-label="Division trail">
      <h4>Division trail</h4>
      <div className="ug-trail">
        {trail.map((entry, index) => <span key={`${index}-${entry}`} className={index === trail.length - 1 ? 'ug-step ug-step--last' : 'ug-step'}>{entry}</span>)}
      </div>
    </section>}
    <style>{`
      .ug-scene{display:flex;flex-direction:column;gap:12px}
      .ug-scene h4{margin:0 0 6px;font-size:12px}
      .ug-factors{display:flex;gap:8px}
      .ug-factor{padding:4px 10px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .ug-factor--current{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .ug-value{font-size:28px;font-weight:700;font-family:monospace;padding:8px 12px;border-radius:6px;background:var(--surface);display:inline-block}
      .ug-value--no{color:#b91c1c}
      .ug-note{margin:6px 0 0;font-size:12px}
      .ug-trail{display:flex;gap:4px;flex-wrap:wrap;align-items:center;font-family:monospace;font-size:13px}
      .ug-step{padding:3px 8px;border:1px solid var(--border);border-radius:4px}
      .ug-step--last{background:#dbeafe;border-color:#0ea5e9;font-weight:700;color:#0f172a;}
    `}</style>
  </div>
}
