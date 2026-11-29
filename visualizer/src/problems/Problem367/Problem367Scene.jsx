// Unique scene for Problem 367: the search range on a number line from 1 to num, with
// left, mid and right markers, plus the mid-squared versus num comparison. It reads only the frame.
export default function Problem367Scene({ run, step }) {
  const num = run.input
  const pct = value => `${(value / num) * 100}%`
  const hasRange = step.left !== null && step.right !== null && step.left <= step.right

  return <div className="p367-scene">
    <h4>Search range on 1 … {num}</h4>
    <div className="p367-line" aria-label="Number line">
      {hasRange && <div className="p367-range" style={{ left: pct(step.left - 1), width: `${((step.right - step.left + 1) / num) * 100}%` }} />}
      <div className="p367-track" />
      {step.left !== null && <span className="p367-marker p367-marker--left" style={{ left: pct(step.left) }}>L {step.left}</span>}
      {step.mid !== null && <span className="p367-marker p367-marker--mid" style={{ left: pct(step.mid) }}>M {step.mid}</span>}
      {step.right !== null && <span className="p367-marker p367-marker--right" style={{ left: pct(step.right) }}>R {step.right}</span>}
    </div>
    {step.square !== null && <div className="p367-compare" aria-label="Comparison">
      <span>{step.mid} × {step.mid} = <b>{step.square}</b></span>
      <span>vs target <b>{num}</b></span>
      <span className="p367-verdict">{step.square === num ? 'equal' : step.square < num ? 'below: search right' : 'above: search left'}</span>
    </div>}
    {step.result !== null && <p className={`p367-result${step.result ? ' p367-result--yes' : ' p367-result--no'}`}>
      {step.result ? `${num} is a perfect square.` : `${num} is not a perfect square.`}
    </p>}
    <style>{`
      .p367-scene{display:flex;flex-direction:column;gap:14px}
      .p367-scene h4{margin:0;font-size:12px;color:var(--text-muted)}
      .p367-line{position:relative;height:56px;margin:0 6px}
      .p367-track{position:absolute;left:0;right:0;top:22px;height:4px;border-radius:2px;background:var(--border)}
      .p367-range{position:absolute;top:18px;height:12px;border-radius:6px;background:#dbeafe;color:#0f172a;}
      .p367-marker{position:absolute;top:0;transform:translateX(-50%);font-size:11px;font-weight:700;white-space:nowrap;padding:2px 5px;border-radius:4px;border:1px solid var(--border);background:var(--surface)}
      .p367-marker--left{top:0;color:#15803d;border-color:#86efac}
      .p367-marker--right{top:34px;color:#1d4ed8;border-color:#93c5fd}
      .p367-marker--mid{top:17px;color:#a16207;border-color:#fcd34d;background:#fef9c3}
      .p367-compare{display:flex;flex-wrap:wrap;gap:10px;font-size:13px;font-family:monospace}
      .p367-verdict{color:var(--text-muted)}
      .p367-result{margin:0;font-weight:700}
      .p367-result--yes{color:#15803d}
      .p367-result--no{color:#b91c1c}
    `}</style>
  </div>
}
