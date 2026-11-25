// Unique scene for Problem 504: the current value, the remainder being prepended and the digits so far.
// It reads only the frame it is given, so seeking backward needs no history.
export default function Base7Scene({ run, step }) {
  const working = step.phase !== 'check_zero' && step.phase !== 'start'
  return <div className="b7-scene">
    <div className="b7-card">
      <span className="b7-label">Input num</span>
      <strong className="b7-big">{run.input}</strong>
      {step.negative && <span className="b7-badge">negative: sign added at the end</span>}
    </div>
    {step.phase !== 'check_zero' && <div className="b7-card">
      <span className="b7-label">Current value (absolute, divided by 7 each step)</span>
      <strong className="b7-big">{step.value}</strong>
    </div>}
    {working && step.remainder !== null && <div className="b7-grid">
      <div className="b7-card b7-card--remainder"><span className="b7-label">Remainder (next digit)</span><strong className="b7-big">{step.remainder}</strong></div>
      <div className="b7-card b7-card--iteration"><span className="b7-label">Iteration</span><strong className="b7-big">{step.iteration}</strong></div>
    </div>}
    <div className="b7-card b7-card--result">
      <span className="b7-label">{step.result !== null ? 'Final result' : 'Digits so far'}</span>
      <strong className="b7-big b7-mono">"{step.digits}"</strong>
    </div>
    <style>{`
      .b7-scene{display:flex;flex-direction:column;gap:12px}
      .b7-card{padding:12px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);display:flex;flex-direction:column;gap:4px}
      .b7-card--remainder{border:2px solid #38bdf8}
      .b7-card--iteration{border:2px solid #a78bfa}
      .b7-card--result{border:2px solid #22c55e;text-align:center}
      .b7-label{font-size:11px;font-weight:600;color:var(--text-muted)}
      .b7-big{font-size:18px;font-family:monospace}
      .b7-mono{word-break:break-all}
      .b7-badge{align-self:flex-start;padding:2px 8px;border-radius:4px;background:#fee2e2;color:#991b1b;font-size:11px;font-weight:600}
      .b7-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    `}</style>
  </div>
}
