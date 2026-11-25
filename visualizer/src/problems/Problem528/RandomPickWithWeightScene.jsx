// Unique scene for Problem 528: the weight bar split into prefix intervals, the target marker,
// and the binary-search range over the indices. It reads only the frame it is given.
const COLORS = ['#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3', '#e0e7ff', '#ffedd5', '#d1fae5', '#fee2e2', '#e0f2fe', '#ede9fe', '#fef9c3', '#f1f5f9']

export default function RandomPickWithWeightScene({ run, step }) {
  const weights = run.input
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const start = (index) => (index === 0 ? 0 : step.prefix[index - 1])
  const targetLeft = total ? `${(step.target / total) * 100}%` : '0%'
  return <div className="rw-scene">
    <section aria-label="Weight intervals">
      <h4>Integers 0 to {total - 1} split by weight</h4>
      <div className="rw-bar">
        {weights.map((weight, index) => {
          const inRange = step.phase !== 'init' && step.phase !== 'compute_prefix' && index >= step.lo && index <= step.hi
          const chosen = step.index === index
          return <div key={index} className={`rw-slice${chosen ? ' rw-slice--chosen' : ''}${inRange ? ' rw-slice--range' : ''}`}
            style={{ flexGrow: weight, background: COLORS[index % COLORS.length] }}>
            <small>{index}</small>
            <strong>w={weight}</strong>
            {step.prefix.length > index && <span>[{start(index)}, {step.prefix[index] - 1}]</span>}
          </div>
        })}
        {step.target != null && total > 0 && step.phase !== 'init' && step.phase !== 'compute_prefix' && (
          <div className="rw-marker" style={{ left: targetLeft }} aria-label="target">target {step.target}</div>
        )}
      </div>
    </section>
    <section aria-label="Prefix sums">
      <h4>prefix (running sums)</h4>
      <div className="rw-row">
        {step.prefix.length === 0 ? <span className="rw-empty">no sums yet</span>
          : step.prefix.map((value, index) => (
            <span key={index} className={`rw-chip${step.mid === index ? ' rw-chip--mid' : ''}`}>[{index}] {value}</span>
          ))}
      </div>
    </section>
    <p className="rw-summary" role="status">{step.phase === 'init' ? 'Weights loaded.' : `Search range lo = ${step.lo}, hi = ${step.hi}${step.mid != null ? `, mid = ${step.mid}` : ''}${step.index != null ? ` · picked index ${step.index}` : ''}`}</p>
    <style>{`
      .rw-scene{display:flex;flex-direction:column;gap:12px}
      .rw-scene h4{margin:0 0 6px;font-size:12px}
      .rw-bar{position:relative;display:flex;gap:2px;min-height:76px;padding-top:18px}
      .rw-slice{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:44px;border:2px solid var(--border);border-radius:4px;font-size:11px;padding:4px}
      .rw-slice small{color:var(--text-muted)}
      .rw-slice--range{border-color:#0284c7}
      .rw-slice--chosen{border-color:#16a34a;border-width:3px;font-weight:700}
      .rw-marker{position:absolute;top:0;transform:translateX(-50%);font-size:11px;font-weight:700;color:#b45309;white-space:nowrap}
      .rw-row{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .rw-chip{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:12px}
      .rw-chip--mid{border:2px solid #8b5cf6;font-weight:700}
      .rw-summary{margin:0;font-size:13px;font-weight:600}
      .rw-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
