// Unique scene for Problem 507: the number, the paired divisors found so far, the running sum
// and the scan position. It reads only the frame it is given, so seeking backward needs no history.
export default function PerfectNumberScene({ run, step }) {
  const num = run.input
  const limit = Math.floor(Math.sqrt(num))
  const scanned = Math.min(step.i ?? 1, limit)
  const pct = limit > 0 ? Math.round((Math.min(scanned, limit) / limit) * 100) : 0
  const verdict = step.isPerfect === null ? null : step.isPerfect
  return <div className="pn-scene">
    <div className="pn-card pn-card--number">
      <span className="pn-label">Number to check</span>
      <strong className="pn-big">{num}</strong>
    </div>
    <section aria-label="Scan progress">
      <h4>Scan i from 2 to √{num} ≈ {limit}</h4>
      <div className="pn-bar"><span style={{ width: `${pct}%` }} /></div>
      <p className="pn-note">current i = {step.i ?? '—'}{step.j !== null && step.j !== undefined ? `, partner j = ${step.j}` : ''}</p>
    </section>
    <section aria-label="Proper divisors found">
      <h4>Proper divisors found</h4>
      <div className="pn-chips">
        {step.divisors.length === 0 ? <span className="pn-empty">none yet</span>
          : step.divisors.map((div, index) => <span key={`${index}-${div}`} className="pn-chip">{div}</span>)}
      </div>
    </section>
    <div className="pn-card pn-card--sum">
      <span className="pn-label">Sum of proper divisors</span>
      <span className="pn-equation">{step.divisors.length ? step.divisors.join(' + ') : '0'} = <strong>{step.total}</strong></span>
      <span className="pn-note">compare with {num}: {step.total === num ? 'equal' : step.total < num ? `${num - step.total} short` : `${step.total - num} over`}</span>
    </div>
    {verdict !== null && <div className={`pn-verdict ${verdict ? 'pn-verdict--yes' : 'pn-verdict--no'}`}>
      {verdict ? 'PERFECT NUMBER' : 'NOT A PERFECT NUMBER'}
    </div>}
    <style>{`
      .pn-scene{display:flex;flex-direction:column;gap:12px}
      .pn-scene h4{margin:0 0 6px;font-size:12px}
      .pn-card{padding:12px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);display:flex;flex-direction:column;gap:4px}
      .pn-card--number{border:2px solid #10b981;text-align:center}
      .pn-card--sum{border:2px solid #a78bfa}
      .pn-label{font-size:11px;font-weight:600;color:var(--text-muted)}
      .pn-big{font-size:26px;font-family:monospace}
      .pn-equation{font-family:monospace;font-size:13px;word-break:break-word}
      .pn-note{margin:0;font-size:11px;color:var(--text-muted)}
      .pn-bar{height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
      .pn-bar span{display:block;height:100%;background:#0ea5e9}
      .pn-chips{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .pn-chip{padding:6px 10px;border:1px solid #10b981;border-radius:6px;background:#dcfce7;color:#065f46;font-family:monospace;font-weight:700}
      .pn-empty{font-size:12px;color:var(--text-muted)}
      .pn-verdict{padding:10px;border-radius:6px;text-align:center;font-weight:700;font-size:13px}
      .pn-verdict--yes{background:#dcfce7;color:#047857}
      .pn-verdict--no{background:#fee2e2;color:#991b1b}
    `}</style>
  </div>
}
