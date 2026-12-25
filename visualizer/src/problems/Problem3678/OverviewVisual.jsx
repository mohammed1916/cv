// Overview visual for Problem 3678: take the average, then count upward from the first integer above it until a value is missing.
const GOAL = 'Return the first positive integer above the average that is absent'

export default function OverviewVisual() {
  return (
    <div className="ov3678" role="img" aria-label={GOAL}>
      <style>{`
.ov3678{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3678 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3678 .cell{fill:var(--surface);stroke:var(--border)}
.ov3678 .hit{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary)}
.ov3678 .gap{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3}
.ov3678 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3678 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3678 .avg{stroke:var(--primary);stroke-width:2}
.ov3678 .probe{animation:ov3678-probe 6s steps(1,end) infinite;opacity:0}
.ov3678 .p1{animation-delay:0s}.ov3678 .p2{animation-delay:1.5s}.ov3678 .p3{animation-delay:3s}
@keyframes ov3678-probe{0%{opacity:0}10%,25%{opacity:1}30%,100%{opacity:0}}
.ov3678 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3678 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3678 *{animation:none!important}.ov3678 .probe{opacity:1}}
`}</style>
      <svg viewBox="0 0 460 150" aria-hidden="true">
        <text className="lbl" x="230" y="14">Values 2, 3, 5 average to 3.33, so search starts at 4</text>
        {[2, 3, 5].map((v, i) => <g key={v}><rect className="cell" x={70 + i * 56} y="26" width="44" height="32" rx="5" /><text className="txt" x={92 + i * 56} y="42">{v}</text></g>)}
        <line className="avg" x1="240" y1="20" x2="240" y2="66" />
        <text className="lbl" x="240" y="78">average 3.33</text>
        {[4, 5, 6, 7].map((v, i) => (
          <g key={v} className={`probe p${i > 2 ? 3 : i}`}>
            <rect className={v === 4 ? 'gap' : 'hit'} x={70 + i * 60} y="92" width="44" height="32" rx="5" fill={v === 4 ? 'none' : undefined} />
            <text className="txt" x={92 + i * 60} y="108">{v}</text>
          </g>
        ))}
        <text className="lbl" x="230" y="142">4 is missing, so it is the answer; the list never needed a full scan</text>
      </svg>
      <div className="cap">Average first, then probe 4, 5, 6, ... and stop at the first value not in the list.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
