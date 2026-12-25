// Overview visual for Problem 3791: count integers whose odd-position digit sum equals their even-position digit sum, digit by digit.
const GOAL = 'Count numbers whose odd-position digit sum equals the even-position digit sum'

const NUM = ['1', '2', '1']

export default function OverviewVisual() {
  return (
    <div className="ov3791" role="img" aria-label={GOAL}>
      <style>{`
.ov3791{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3791 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3791 .cell{fill:var(--surface);stroke:var(--border)}
.ov3791 .odd{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3791 .even{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3791 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3791 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3791 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3791 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3791 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Number 121: odd positions sum 1 + 1 = 2, even position sums 2</text>
        {NUM.map((d, i) => (
          <g key={i}>
            <rect className={i % 2 === 0 ? 'odd' : 'even'} x={110 + i * 70} y="36" width="56" height="36" rx="6" />
            <text className="txt" x={138 + i * 70} y="54">{d}</text>
            <text className="lbl" x={138 + i * 70} y="88">{i % 2 === 0 ? 'odd place' : 'even place'}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="116">Balanced: 2 equals 2, so 121 qualifies</text>
        <text className="lbl" x="220" y="138">A digit DP tracks the running difference digit by digit</text>
      </svg>
      <div className="cap">Track the difference of the two alternating sums as digits are placed.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
