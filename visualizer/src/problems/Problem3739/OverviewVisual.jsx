// Overview visual for Problem 3739: map values to +1 when they match the target and -1 otherwise, then count subarrays whose balance is positive.
const GOAL = 'Count subarrays whose match-versus-miss balance is positive'

const VALS = [2, 2, 5, 2]
const TARGET = 2

export default function OverviewVisual() {
  return (
    <div className="ov3739" role="img" aria-label={GOAL}>
      <style>{`
.ov3739{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3739 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3739 .cell{fill:var(--surface);stroke:var(--border)}
.ov3739 .plus{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3739 .minus{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3739 .run{animation:ov3739-run 8s steps(1,end) infinite;opacity:.3}
@keyframes ov3739-run{0%,30%{opacity:.3}35%,100%{opacity:1}}
.ov3739 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3739 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3739 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3739 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3739 *{animation:none!important}.ov3739 .run{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Target {TARGET}: +1 for a match, -1 otherwise</text>
        {VALS.map((v, i) => {
          const hit = v === TARGET
          return (
            <g key={i} className="run">
              <rect className={hit ? 'plus' : 'minus'} x={40 + i * 96} y="34" width="66" height="34" rx="6" />
              <text className="txt" x={73 + i * 96} y="51">{v}</text>
              <text className="lbl" x={73 + i * 96} y="82">{hit ? '+1' : '-1'}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="108">Subarray [2,2] scores +2 and counts; [2,2,5] scores +1 and also counts</text>
        <text className="lbl" x="220" y="130">Prefix balances give the count of positive subarrays</text>
      </svg>
      <div className="cap">Each element is a +1 or -1 step; positive subarray sums are counted.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
