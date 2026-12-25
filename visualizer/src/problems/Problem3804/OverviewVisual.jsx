// Overview visual for Problem 3804: count subarrays whose sum equals one of their own elements, growing each subarray from every start.
const GOAL = 'Count subarrays whose sum equals one of the elements inside them'

const VALS = [2, 3, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3804" role="img" aria-label={GOAL}>
      <style>{`
.ov3804{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3804 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3804 .cell{fill:var(--surface);stroke:var(--border)}
.ov3804 .win{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3804-win 9s steps(1,end) infinite}
.ov3804 .w2{animation-delay:3s}
@keyframes ov3804-win{0%,30%{opacity:1}35%,100%{opacity:0}}
.ov3804 .hit{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3804 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3804 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3804 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3804 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3804 *{animation:none!important}.ov3804 .win{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each subarray's sum is tested against the values inside that subarray</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v === 5 ? 'hit' : 'cell'} x={60 + i * 110} y="40" width="66" height="36" rx="6" />
            <text className="txt" x={93 + i * 110} y="58">{v}</text>
          </g>
        ))}
        <rect className="win" x="54" y="32" width="176" height="52" rx="8" />
        <rect className="win w2" x="54" y="32" width="66" height="52" rx="8" />
        <text className="lbl" x="220" y="112">Sums of contiguous runs are compared with the values inside them</text>
        <text className="lbl" x="220" y="134">Grow each subarray from a fixed start and count the matches</text>
      </svg>
      <div className="cap">For each start, the running sum is checked against each element of the growing subarray.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
