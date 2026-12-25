// Overview visual for Problem 3701: add values at even indices and subtract values at odd indices in one pass.
const GOAL = 'Add the even-index values and subtract the odd-index values'

const VALS = [5, 2, 7, 1]

export default function OverviewVisual() {
  return (
    <div className="ov3701" role="img" aria-label={GOAL}>
      <style>{`
.ov3701{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3701 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3701 .cell{fill:var(--surface);stroke:var(--border)}
.ov3701 .plus{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3701 .sum{font:600 14px monospace;fill:var(--primary);text-anchor:middle}
.ov3701 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3701 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3701 .run{animation:ov3701-run 6s steps(1,end) infinite}
@keyframes ov3701-run{0%,20%{opacity:.3}25%,100%{opacity:1}}
.ov3701 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3701 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3701 *{animation:none!important}.ov3701 .run{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Index 0 and 2 add; index 1 and 3 subtract</text>
        {VALS.map((v, i) => (
          <g key={i} className="run">
            <rect className={i % 2 === 0 ? 'plus' : 'cell'} x={50 + i * 90} y="34" width="60" height="34" rx="6" />
            <text className="txt" x={80 + i * 90} y="51">{v}</text>
            <text className="lbl" x={80 + i * 90} y="84">{i % 2 === 0 ? '+' : '-'}</text>
          </g>
        ))}
        <text className="sum" x="220" y="122">5 - 2 + 7 - 1 = 9</text>
        <text className="lbl" x="220" y="142">One left-to-right pass keeps a running total</text>
      </svg>
      <div className="cap">Each value is added or subtracted by the parity of its index as the scan moves right.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
