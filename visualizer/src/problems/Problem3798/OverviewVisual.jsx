// Overview visual for Problem 3798: keep the longest prefix that ends at a digit 2, since only a final 2 makes the number even.
const GOAL = 'Keep the longest prefix that ends with the digit 2'

const DIG = ['4', '1', '2', '7', '2']

export default function OverviewVisual() {
  return (
    <div className="ov3798" role="img" aria-label={GOAL}>
      <style>{`
.ov3798{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3798 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3798 .cell{fill:var(--surface);stroke:var(--border)}
.ov3798 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3798 .cut{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2;opacity:.5}
.ov3798 .end{animation:ov3798-end 7s steps(1,end) infinite}
@keyframes ov3798-end{0%,40%{opacity:1}45%,100%{opacity:.6}}
.ov3798 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3798 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3798 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3798 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3798 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">The longest prefix that ends at a 2 is kept; digits after it are cut</text>
        {DIG.map((d, i) => (
          <g key={i} className={i === 4 ? 'end' : undefined}>
            <rect className={i <= 4 && i >= 0 && d === '2' && i === 4 ? 'keep' : i <= 2 ? 'keep' : 'cut'} x={40 + i * 76} y="40" width="58" height="36" rx="6" />
            <text className="txt" x={69 + i * 76} y="58">{d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="108">Keep 4 1 2 7 2 up to the last 2 at the end of the prefix</text>
        <text className="lbl" x="220" y="130">Then count the longest prefix that ends in 2</text>
      </svg>
      <div className="cap">Find the longest prefix whose last digit is 2 and keep it.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
