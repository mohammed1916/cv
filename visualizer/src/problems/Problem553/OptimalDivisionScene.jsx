// Unique scene for Problem 553: numbers in order, the numerator on top and the denominator
// chain built one term at a time. Reads only the frame it is given.
export default function OptimalDivisionScene({ run, step }) {
  const nums = run.input
  const chain = step.denominatorSoFar ?? []
  const fullChain = step.phase === 'compute' || step.phase === 'return'
  const shownChain = fullChain ? nums.slice(1) : chain
  return <div className="od-scene">
    <section aria-label="Input array">
      <h4>Input order</h4>
      <div className="od-row">
        {nums.map((value, index) => {
          const isTop = index === 0 && nums.length >= 2
          const isCurrent = step.activeIndex === index
          const inChain = index > 0 && index <= shownChain.length
          return <span key={index} className={`od-chip${isTop ? ' od-chip--top' : ''}${isCurrent ? ' od-chip--current' : ''}${inChain ? ' od-chip--bottom' : ''}`}>{value}</span>
        })}
      </div>
    </section>
    <section aria-label="Numerator and denominator">
      <h4>Numerator (stays on top)</h4>
      <div className="od-num">{step.numerator ?? '—'}</div>
      {nums.length >= 3 && <>
        <h4>Denominator chain (divided in order)</h4>
        <div className="od-chain">
          {shownChain.length === 0 ? <span className="od-empty">none yet</span>
            : shownChain.map((value, index) => <span key={`${index}-${value}`} className="od-term">{index > 0 && <b>/</b>}{value}</span>)}
        </div>
      </>}
    </section>
    {step.expression && <section aria-label="Expression">
      <h4>Expression</h4>
      <div className="od-expression">{step.expression}</div>
    </section>}
    <style>{`
      .od-scene{display:flex;flex-direction:column;gap:12px}
      .od-scene h4{margin:0 0 6px;font-size:12px}
      .od-row{display:flex;flex-wrap:wrap;gap:6px}
      .od-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
      .od-chip--top{border:2px solid #38bdf8;background:#e0f2fe;font-weight:700;color:#0f172a;}
      .od-chip--bottom{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .od-chip--current{outline:2px solid #f97316}
      .od-num{display:inline-block;padding:6px 12px;border:2px solid #38bdf8;border-radius:6px;font-weight:700;font-family:monospace;background:#e0f2fe;color:#075985}
      .od-chain{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-family:monospace;padding:6px;border-radius:4px;background:var(--surface);min-height:30px}
      .od-term{padding:3px 6px;border-radius:4px;background:#fef3c7;color:#92400e;font-weight:700}
      .od-term b{margin-right:4px;color:var(--text-muted)}
      .od-empty{color:var(--text-muted);font-size:12px}
      .od-expression{font-family:monospace;font-size:16px;font-weight:700;padding:8px;border-radius:6px;background:var(--code-bg)}
    `}</style>
  </div>
}
