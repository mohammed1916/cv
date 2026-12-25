// Overview visual for Problem 3690: one operation lifts a contiguous block out of nums1 and reinserts it elsewhere; count moves until it matches nums2.
const GOAL = 'Turn the first array into the second with the fewest block moves'

export default function OverviewVisual() {
  return (
    <div className="ov3690" role="img" aria-label={GOAL}>
      <style>{`
.ov3690{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3690 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3690 .cell{fill:var(--surface);stroke:var(--border)}
.ov3690 .block{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3690 .lift{animation:ov3690-lift 7s ease-in-out infinite}
@keyframes ov3690-lift{0%,15%{transform:translateY(0)}35%,65%{transform:translateY(-26px)}85%,100%{transform:translateY(0)}}
.ov3690 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3690 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3690 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3690 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3690 *{animation:none!important}.ov3690 .lift{transform:none}}
`}</style>
      <svg viewBox="0 0 460 150" aria-hidden="true">
        <text className="lbl" x="230" y="14">Lift a contiguous block and reinsert it anywhere: one operation</text>
        {[1, 2, 3, 4].map((v, i) => (
          <g key={i} className={i === 1 || i === 2 ? 'lift' : undefined}>
            <rect className={i === 1 || i === 2 ? 'block' : 'cell'} x={60 + i * 70} y="60" width="54" height="34" rx="6" />
            <text className="txt" x={87 + i * 70} y="77">{v}</text>
          </g>
        ))}
        <text className="lbl" x="230" y="124">Block [2, 3] moves to the end; compare the array with the target after each move</text>
        <text className="lbl" x="230" y="142">Target and current array must match exactly</text>
      </svg>
      <div className="cap">Each move lifts a block and drops it at its new place; count the moves until the arrays match.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
