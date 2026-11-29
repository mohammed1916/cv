// Unique scene for Problem 248: the inclusive bounds, the length being checked, the candidate
// and its verdict, and the numbers counted so far. It reads only the frame it is given.
export default function StrobogrammaticNumberIiiScene({ run, step }) {
  const { low, high } = run.input
  const lengths = []
  for (let length = low.length; length <= high.length; length++) lengths.push(length)
  const verdictText = step.phase === 'count' ? 'inside the range: counted'
    : step.phase === 'check' ? 'outside the range: not counted'
      : step.phase === 'done' ? 'finished'
        : step.phase === 'length' ? 'checking this length' : 'starting'
  return <div className="sn3-scene">
    <section aria-label="Bounds">
      <h4>Inclusive range</h4>
      <div className="sn3-bounds">
        <span className="sn3-bound">low = {low}</span>
        <span className="sn3-bound">high = {high}</span>
      </div>
    </section>
    <section aria-label="Lengths">
      <h4>Lengths in range</h4>
      <div className="sn3-lengths">
        {lengths.map(length => <span key={length} className={`sn3-length${step.length === length ? ' sn3-length--active' : ''}`}>
          {length} digit{length === 1 ? '' : 's'}
          {length === low.length ? ' (low bound applies)' : ''}
          {length === high.length ? ' (high bound applies)' : ''}
        </span>)}
      </div>
    </section>
    <section aria-label="Candidate">
      <h4>Candidate</h4>
      <p className="sn3-candidate">
        {step.candidate !== null ? <><b>{step.candidate}</b> {verdictText}</> : verdictText}
      </p>
    </section>
    <section aria-label="Counted numbers">
      <h4>Counted so far: {step.total}</h4>
      <div className="sn3-counted">
        {step.counted.length === 0 ? <span className="sn3-empty">none yet</span>
          : step.counted.map((value, index) => <span key={`${index}-${value}`} className={`sn3-chip${step.candidate === value && step.phase === 'count' ? ' sn3-chip--new' : ''}`}>{value}</span>)}
      </div>
    </section>
    <p className="sn3-status" role="status">{step.message}</p>
    <style>{`
      .sn3-scene{display:flex;flex-direction:column;gap:12px}
      .sn3-scene h4{margin:0 0 6px;font-size:12px}
      .sn3-bounds,.sn3-lengths,.sn3-counted{display:flex;flex-wrap:wrap;gap:6px;min-height:28px}
      .sn3-bound{padding:4px 10px;border-radius:6px;background:#ede9fe;border:1px solid #8b5cf6;font-size:12px;font-weight:700;color:#5b21b6}
      .sn3-length{padding:4px 10px;border-radius:6px;border:1px solid var(--border);font-size:12px}
      .sn3-length--active{background:#dbeafe;border-color:#0ea5e9;font-weight:700;color:#0f172a;}
      .sn3-candidate{margin:0;font-size:13px}
      .sn3-chip{padding:4px 8px;border-radius:4px;background:#dcfce7;border:1px solid #16a34a;color:#166534;font-size:12px;font-weight:700}
      .sn3-chip--new{outline:2px solid #111827}
      .sn3-empty{color:var(--text-muted);font-size:12px}
      .sn3-status{margin:0;font-size:13px;font-weight:700}
    `}</style>
  </div>
}
