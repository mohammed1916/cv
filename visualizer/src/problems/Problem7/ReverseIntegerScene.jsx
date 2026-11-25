import { INT_MIN, INT_MAX } from './algorithm'

// Unique scene for Problem 7: the current x, the popped digit, res, and the 32-bit bound checks.
// It reads only the frame it is given, so stepping backward needs no history.
export default function ReverseIntegerScene({ run, step }) {
  const overflow = step.overflow
  const checking = step.phase === 'check_max' || step.phase === 'check_min'
  const done = step.phase === 'done'
  const comparison = step.phase === 'check_max' ? '>' : '<'
  const limitText = step.phase === 'check_max' ? `${step.limit} (MAX // 10)` : `${step.limit} (MIN // 10)`

  return <div className="rev-scene">
    <div className="rev-row">
      <div className="rev-card">
        <span className="rev-label">Current x</span>
        <strong className="rev-value">{step.x}</strong>
      </div>
      <div className="rev-card rev-card--digit">
        <span className="rev-label">Popped digit</span>
        <strong className="rev-value">{step.digit ?? '·'}</strong>
      </div>
      <div className="rev-card rev-card--res">
        <span className="rev-label">Result so far (res)</span>
        <strong className="rev-value">{step.res}</strong>
        {step.phase === 'push' && <span className="rev-equation">({step.prevRes} × 10) + {step.digit}</span>}
      </div>
    </div>

    <div className="rev-bounds" aria-label="32-bit bounds">
      <span>MIN = {INT_MIN}</span>
      <span>MAX = {INT_MAX}</span>
    </div>

    {checking && <div className="rev-check">
      Checking whether res ({step.res}) {comparison} {limitText}
      {step.digit !== null ? ` with digit ${step.digit}` : ''}.
    </div>}

    {overflow && <div className="rev-alert rev-alert--overflow">32-bit overflow detected. The answer is 0.</div>}
    {done && !overflow && <div className="rev-alert rev-alert--ok">Reversed value {step.answer} stays within the 32-bit range.</div>}

    <style>{`
      .rev-scene{display:flex;flex-direction:column;gap:12px}
      .rev-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .rev-card{padding:10px;border:1px solid var(--border);border-radius:8px;display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}
      .rev-card--digit{border-color:#f59e0b}
      .rev-card--res{border-color:#22c55e}
      .rev-label{font-size:12px;color:var(--text-muted)}
      .rev-value{font-size:22px;font-variant-numeric:tabular-nums}
      .rev-equation{font-size:12px}
      .rev-bounds{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;font-family:monospace;color:var(--text-muted)}
      .rev-check{padding:8px 10px;border-radius:6px;background:#eff6ff;color:#1e3a8a;font-size:13px}
      .rev-alert{padding:8px 10px;border-radius:6px;font-weight:600;font-size:13px}
      .rev-alert--overflow{background:#fee2e2;color:#991b1b}
      .rev-alert--ok{background:#dcfce7;color:#166534}
    `}</style>
  </div>
}
