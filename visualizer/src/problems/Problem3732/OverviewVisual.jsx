// Overview visual for Problem 3732: the product is linear in the replaced value, so only the two extreme values need checking.
const GOAL = 'Since the product is linear in one replaced value, test only the two extremes'

const VALS = [3, 5, 2]

export default function OverviewVisual() {
  return (
    <div className="ov3732" role="img" aria-label={GOAL}>
      <style>{`
.ov3732{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3732 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3732 .cell{fill:var(--surface);stroke:var(--border)}
.ov3732 .ext{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3732-ext 7s steps(1,end) infinite}
@keyframes ov3732-ext{0%,45%{opacity:.25}50%,100%{opacity:1}}
.ov3732 .line{stroke:var(--primary);stroke-width:2;fill:none}
.ov3732 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3732 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3732 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3732 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3732 *{animation:none!important}.ov3732 .ext{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Product as a line in the replaced value: the best is at an end</text>
        <line className="line" x1="60" y1="120" x2="380" y2="40" />
        <circle className="cell" cx="60" cy="120" r="8" />
        <circle className="ext" cx="380" cy="40" r="8" />
        <text className="lbl" x="60" y="106">low</text>
        <text className="lbl" x="380" y="26">high</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={80 + i * 110} y="60" width="60" height="34" rx="6" />
            <text className="txt" x={110 + i * 110} y="77">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="142">Check the smallest and largest candidates only; the middle cannot win</text>
      </svg>
      <div className="cap">A straight line peaks at an endpoint, so the two extreme values are enough.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
