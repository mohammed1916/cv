// Unique scene for Problem 410: the values as bars, coloured by the greedy part they fall in,
// with the binary-search range and the candidate bound drawn on the same value scale.
// It reads only the frame it is given, so seeking backward needs no history.
const PART_COLOURS = ['#dbeafe', '#fce7f3', '#dcfce7', '#fef9c3', '#ede9fe', '#ffedd5']

export default function SplitBoundScene({ run, step }) {
  const nums = run.input.nums
  const top = Math.max(step.hi, 1)
  const pct = value => `${Math.max(0, Math.min(100, (value / top) * 100))}%`
  const partOf = new Array(nums.length).fill(-1)
  step.segments.forEach((segment, part) => {
    for (let k = segment.from; k < segment.to; k++) partOf[k] = part
  })
  const verdict = step.feasible === null ? 'scanning' : step.feasible ? 'feasible' : 'not feasible'
  const sumSoFar = step.phase === 'init' ? null : step.current

  return <div className="sb-scene">
    <section aria-label="Values in parts">
      <h4>Values · coloured by the part they join</h4>
      <div className="sb-bars">
        {nums.map((value, k) => {
          const isCurrent = step.index === k && step.phase !== 'done'
          return <div key={k} className={`sb-bar${isCurrent ? ' sb-bar--current' : ''}`}
            style={{ background: partOf[k] >= 0 ? PART_COLOURS[partOf[k] % PART_COLOURS.length] : 'var(--surface2)' }}>
            <span className="sb-value">{value}</span>
            <span className="sb-stick" style={{ height: `${Math.max(6, (value / top) * 90)}px` }} />
            <span className="sb-index">{k}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Binary search range">
      <h4>Search range on the value scale</h4>
      <div className="sb-axis">
        <div className="sb-range" style={{ left: pct(step.lo), width: `calc(${pct(step.hi)} - ${pct(step.lo)})` }} />
        <div className="sb-marker sb-marker--lo" style={{ left: pct(step.lo) }}>lo {step.lo}</div>
        <div className="sb-marker sb-marker--hi" style={{ left: pct(step.hi) }}>hi {step.hi}</div>
        {step.mid !== null && <div className="sb-marker sb-marker--mid" style={{ left: pct(step.mid) }}>mid {step.mid}</div>}
      </div>
    </section>
    <section aria-label="Feasibility check">
      <div className="sb-summary">
        <span><b>Parts needed</b> <code>{step.parts}</code> of at most <code>{step.k}</code></span>
        <span><b>Open part sum</b> <code>{sumSoFar ?? '—'}</code></span>
        <span className={`sb-verdict sb-verdict--${step.feasible === null ? 'scan' : step.feasible ? 'ok' : 'bad'}`}>{verdict}</span>
      </div>
    </section>
    <style>{`
      .sb-scene{display:flex;flex-direction:column;gap:14px}
      .sb-scene h4{margin:0 0 6px;font-size:12px}
      .sb-bars{display:flex;gap:4px;align-items:flex-end;flex-wrap:wrap;min-height:130px}
      .sb-bar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:34px;padding:4px 3px;border:1px solid var(--border);border-radius:4px;gap:3px}
      .sb-bar--current{outline:2px solid #7c3aed;outline-offset:1px}
      .sb-value{font-family:monospace;font-weight:700;font-size:12px}
      .sb-stick{display:block;width:14px;border-radius:3px;background:#64748b}
      .sb-index{font-size:10px;color:var(--text-muted)}
      .sb-axis{position:relative;height:46px;border-radius:6px;background:var(--surface2);border:1px solid var(--border);margin-top:18px}
      .sb-range{position:absolute;top:14px;height:12px;border-radius:6px;background:#bae6fd;color:#0f172a;}
      .sb-marker{position:absolute;top:-16px;transform:translateX(-50%);font-size:11px;font-weight:700;white-space:nowrap}
      .sb-marker--lo{color:#047857}
      .sb-marker--hi{color:#b45309;top:34px}
      .sb-marker--mid{color:#7c3aed}
      .sb-summary{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;align-items:center}
      .sb-summary code{font-weight:700}
      .sb-verdict{padding:4px 10px;border-radius:4px;font-weight:700}
      .sb-verdict--ok{background:#d1fae5;color:#065f46}
      .sb-verdict--bad{background:#fee2e2;color:#991b1b}
      .sb-verdict--scan{background:#fef3c7;color:#92400e}
    `}</style>
  </div>
}
