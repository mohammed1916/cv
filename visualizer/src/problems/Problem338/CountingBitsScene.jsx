// Unique scene for Problem 338: the dp strip, with the current index, the half it reuses and its binary form.
// It reads only the frame it is given, so seeking backward needs no history.
export default function CountingBitsScene({ run, step }) {
  const filling = step.phase === 'fill'
  return <div className="cb-scene">
    <h4>dp array (value, index, binary index)</h4>
    <div className="cb-strip">
      {step.dp.map((value, index) => {
        const active = filling && step.i === index
        const half = filling && step.half === index
        return <div key={index} className={`cb-cell${active ? ' cb-cell--active' : ''}${half ? ' cb-cell--half' : ''}`}>
          <strong>{value}</strong>
          <span>{index}</span>
          <small>{index.toString(2)}</small>
        </div>
      })}
    </div>
    {filling && <div className="cb-formula" aria-label="Current step">
      <div>i = {step.i} ({step.binary} in binary)</div>
      <div>i &gt;&gt; 1 = {step.half} (reuses dp[{step.half}] = {step.dp[step.half]})</div>
      <div>i &amp; 1 = {step.lsb} ({step.lsb ? 'odd' : 'even'})</div>
      <div className="cb-formula-result">dp[{step.i}] = {step.dp[step.i]}</div>
    </div>}
    {step.phase === 'done' && <div className="cb-done">Final: [{step.dp.join(', ')}]</div>}
    <style>{`
      .cb-scene{display:flex;flex-direction:column;gap:12px}
      .cb-scene h4{margin:0 0 6px;font-size:12px}
      .cb-strip{display:flex;gap:4px;flex-wrap:wrap}
      .cb-cell{min-width:46px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-size:12px}
      .cb-cell span{color:var(--text-muted);font-size:10px}
      .cb-cell small{color:#627794;font-size:9px}
      .cb-cell--half{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .cb-cell--active{background:#fbbf24;border:2px solid #f59e0b;transform:translateY(-4px);color:#0f172a;}
      .cb-formula{padding:8px;border-radius:6px;border:1px solid var(--border);font-size:12px;display:flex;flex-direction:column;gap:3px}
      .cb-formula-result{font-weight:700;color:#0b7db0}
      .cb-done{padding:8px 10px;border-radius:6px;background:#f0fdf4;border:2px solid #86efac;color:#15803d;font-weight:700;font-size:12px}
    `}</style>
  </div>
}
