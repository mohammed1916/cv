// Overview visual for Problem 3695: values in one swap group can be rearranged freely, so the largest values go to the even positions.
const GOAL = 'Rearrange each swap group so the largest values land on even positions'

const VALS = [1, 9, 4, 7]

export default function OverviewVisual() {
  const sorted = [...VALS].sort((a, b) => b - a)
  return (
    <div className="ov3695" role="img" aria-label={GOAL}>
      <style>{`
.ov3695{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3695 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3695 .cell{fill:var(--surface);stroke:var(--border)}
.ov3695 .even{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3695 .mv{animation:ov3695-mv 7s ease-in-out infinite}
@keyframes ov3695-mv{0%,20%{transform:translateX(0)}45%,100%{transform:translateX(0)}}
.ov3695 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3695 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3695 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3695 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3695 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Positions 0 to 3: even positions take the largest values</text>
        {[0, 1, 2, 3].map(i => (
          <g key={i} className="mv">
            <text className="lbl" x={80 + i * 80} y="48">{i % 2 === 0 ? 'even' : 'odd'}</text>
            <rect className={i % 2 === 0 ? 'even' : 'cell'} x={52 + i * 80} y="56" width="56" height="34" rx="6" />
            <text className="txt" x={80 + i * 80} y="73">{sorted[i]}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="124">Original order was {VALS.join(', ')}; only swaps within a group are allowed</text>
        <text className="lbl" x="220" y="142">Sum the even-index values after rearranging</text>
      </svg>
      <div className="cap">Within each swap group, the largest remaining values fill the even positions first.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
