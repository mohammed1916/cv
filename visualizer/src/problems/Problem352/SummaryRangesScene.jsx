// Unique scene for Problem 352: the seen values drawn as ranges on a number line,
// with the value being added marked and the ranges listed beside it.
export default function SummaryRangesScene({ run, step }) {
  const values = run.input
  const lo = Math.min(0, ...values)
  const hi = Math.max(10, ...values)
  const span = Math.max(1, hi - lo)
  const x = v => ((v - lo) / span) * 100
  return <div className="sr-scene">
    <div className="sr-line" role="img" aria-label={`Number line of seen ranges: ${step.ranges.map(([a, b]) => a === b ? `${a}` : `${a} to ${b}`).join('; ') || 'none'}`}>
      <div className="sr-axis" />
      {step.ranges.map(([a, b], i) => (
        <div key={`${a}-${b}`} className={`sr-range${step.position === i && step.phase !== 'done' ? ' sr-range--near' : ''}`}
          style={{ left: `${x(a)}%`, width: `${Math.max(x(b) - x(a), 1.2)}%` }}>
          <span>{a === b ? a : `${a}–${b}`}</span>
        </div>
      ))}
      {step.value !== null && step.value !== undefined && (
        <div className="sr-value" style={{ left: `${x(step.value)}%` }}>
          <span>{step.value}</span>
        </div>
      )}
    </div>
    <p className="sr-status">
      {step.value === null || step.value === undefined
        ? `Seen so far: ${values.slice(0, Math.max(0, step.index)).length} value(s).`
        : `Adding ${step.value}: ${step.phase === 'insert' ? 'new range' : step.phase === 'merge' ? 'merged with a neighbour' : 'checking position'}.`}
    </p>
    <ol className="sr-list" aria-label="Current ranges">
      {step.ranges.length === 0 ? <li className="sr-empty">none yet</li>
        : step.ranges.map(([a, b]) => <li key={`${a}-${b}-list`}>{a === b ? `[${a}]` : `[${a}, ${b}]`}</li>)}
    </ol>
    <style>{`
      .sr-scene{display:flex;flex-direction:column;gap:12px}
      .sr-line{position:relative;height:72px;margin:8px 4px}
      .sr-axis{position:absolute;left:0;right:0;top:50%;height:2px;background:var(--border,#888)}
      .sr-range{position:absolute;top:calc(50% - 14px);height:28px;border-radius:6px;background:#dbeafe;border:1px solid #0ea5e9;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#1e40af;overflow:hidden;white-space:nowrap}
      .sr-range--near{background:#fde68a;border-color:#d97706;color:#92400e}
      .sr-value{position:absolute;top:calc(50% + 18px);transform:translateX(-50%);font-size:11px;font-weight:700;color:var(--text,#111)}
      .sr-value::before{content:"";display:block;margin:0 auto 2px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:7px solid #d97706}
      .sr-status{margin:0;font-size:12px;color:var(--text-muted,#555)}
      .sr-list{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none;font-size:12px}
      .sr-list li{padding:4px 8px;border:1px solid var(--border,#888);border-radius:4px}
      .sr-empty{color:var(--text-muted,#555)}
    `}</style>
  </div>
}
