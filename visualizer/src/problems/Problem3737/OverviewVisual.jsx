// Overview visual for Problem 3737: map each value to +1 when it equals the target and -1 otherwise, then count subarrays with a positive sum.
const GOAL = 'Turn matches into +1 and others into -1, then count subarrays with a positive sum'

const VALS = [4, 1, 4, 4]
const TARGET = 4

export default function OverviewVisual() {
  return (
    <div className="ov3737" role="img" aria-label={GOAL}>
      <style>{`
.ov3737{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3737 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3737 .cell{fill:var(--surface);stroke:var(--border)}
.ov3737 .plus{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3737 .minus{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3737 .sign{animation:ov3737-sign 8s steps(1,end) infinite;opacity:.3}
@keyframes ov3737-sign{0%,30%{opacity:.3}35%,100%{opacity:1}}
.ov3737 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3737 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3737 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3737 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3737 *{animation:none!important}.ov3737 .sign{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Target {TARGET}: matches score +1, others -1</text>
        {VALS.map((v, i) => {
          const hit = v === TARGET
          return (
            <g key={i} className="sign">
              <rect className={hit ? 'plus' : 'minus'} x={40 + i * 96} y="34" width="66" height="34" rx="6" />
              <text className="txt" x={73 + i * 96} y="51">{v}</text>
              <text className="lbl" x={73 + i * 96} y="82">{hit ? '+1' : '-1'}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="108">Sums of [4] and [4,1,4] are positive; [1] is not</text>
        <text className="lbl" x="220" y="130">Count subarrays by prefix sums and their order</text>
      </svg>
      <div className="cap">Each element becomes a +1 or -1 step; positive running sums mark the subarrays to count.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
