// Unique scene for Problem 69: the search interval as a bar over [0, x // 2], the markers
// for left, mid and right, the square compared against x, and the midpoints tried so far.
// Visual limit: the bar is a linear scale, so very close markers can overlap.
export default function SqrtxScene({ run, step }) {
  const x = run.input
  const hi = Math.max(1, Math.floor(x / 2))
  const pct = value => `${Math.min(100, Math.max(0, (value / hi) * 100))}%`
  const hasInterval = step.left != null && step.right != null
  const squareShare = step.square != null && x > 0 ? Math.min(100, (step.square / x) * 100) : 0
  return <div className="sx-scene">
    <section aria-label="Search interval">
      <h4>Search interval inside [0, {hi}]</h4>
      <div className="sx-track">
        {hasInterval && <div className="sx-range" style={{ left: pct(step.left), width: `calc(${pct(step.right)} - ${pct(step.left)})` }} />}
        {hasInterval && <span className="sx-mark sx-mark--left" style={{ left: pct(step.left) }}>left {step.left}</span>}
        {hasInterval && <span className="sx-mark sx-mark--right" style={{ left: pct(step.right) }}>right {step.right}</span>}
        {step.mid != null && <span className="sx-mark sx-mark--mid" style={{ left: pct(step.mid) }}>mid {step.mid}</span>}
      </div>
    </section>
    <section aria-label="Square against x" className="sx-compare">
      <div>
        <small>x</small>
        <div className="sx-bar"><i style={{ width: '100%' }} /></div>
        <b>{x}</b>
      </div>
      <div>
        <small>mid × mid</small>
        <div className="sx-bar"><i className={step.square != null && step.square > x ? 'sx-bar--over' : ''} style={{ width: `${squareShare}%` }} /></div>
        <b>{step.square ?? '—'}</b>
      </div>
    </section>
    <p className="sx-message">{step.message}</p>
    <section aria-label="Midpoints tried">
      <h4>Midpoints tried ({step.tried.length})</h4>
      <div className="sx-tried">
        {step.tried.length === 0 ? <small>none yet</small>
          : step.tried.map((m, index) => <span key={index} className={index === step.tried.length - 1 ? 'sx-chip sx-chip--last' : 'sx-chip'}>{m}</span>)}
      </div>
    </section>
    {step.done && <section aria-label="Result" className="sx-result">
      <small>Answer</small>
      <strong>{step.result}</strong>
    </section>}
    <style>{`
      .sx-scene{display:flex;flex-direction:column;gap:12px}
      .sx-scene h4{margin:0 0 6px;font-size:12px}
      .sx-track{position:relative;height:56px;border-radius:6px;background:var(--surface2);border:1px solid var(--border);margin-top:20px}
      .sx-range{position:absolute;top:18px;height:14px;border-radius:4px;background:#bfdbfe;color:#0f172a;}
      .sx-mark{position:absolute;top:-18px;transform:translateX(-50%);font:700 11px monospace;white-space:nowrap;color:var(--text)}
      .sx-mark--mid{top:36px;color:#7c3aed}
      .sx-mark--left{color:#0369a1}
      .sx-mark--right{color:#0369a1}
      .sx-compare{display:flex;flex-direction:column;gap:8px}
      .sx-compare>div{display:grid;grid-template-columns:90px 1fr 70px;gap:8px;align-items:center;font-size:12px}
      .sx-compare small{color:var(--text-muted)}
      .sx-bar{height:12px;border-radius:6px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
      .sx-bar i{display:block;height:100%;background:#3b82f6}
      .sx-bar i.sx-bar--over{background:#f97316}
      .sx-message{margin:0;font-size:13px}
      .sx-tried{display:flex;flex-wrap:wrap;gap:6px}
      .sx-chip{padding:4px 8px;border-radius:6px;border:1px solid var(--border);font:600 12px monospace;background:var(--surface)}
      .sx-chip--last{border-color:#8b5cf6;background:#ede9fe;color:#5b21b6}
      .sx-scene small{font-size:12px}
      .sx-result{padding:10px;border-radius:6px;border:2px solid #86efac;background:#f0fdf4;color:#15803d;display:flex;flex-direction:column;gap:2px}
      .sx-result strong{font-size:20px}
    `}</style>
  </div>
}
