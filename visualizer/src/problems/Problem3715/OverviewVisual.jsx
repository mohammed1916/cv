// Overview visual for Problem 3715: two values multiply to a perfect square exactly when their square-free parts match; a tree walk counts such pairs.
const GOAL = 'Count value pairs whose product is a perfect square, using square-free parts'

const PAIRS = [['8', '2'], ['12', '27'], ['5', '6']]

export default function OverviewVisual() {
  return (
    <div className="ov3715" role="img" aria-label={GOAL}>
      <style>{`
.ov3715{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3715 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3715 .cell{fill:var(--surface);stroke:var(--border)}
.ov3715 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3715-hit 8s steps(1,end) infinite;opacity:.3}
@keyframes ov3715-hit{0%,30%{opacity:.3}35%,100%{opacity:1}}
.ov3715 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3715 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3715 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3715 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3715 *{animation:none!important}.ov3715 .hit{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Square-free part: 8 gives 2, 2 gives 2, so 8 times 2 is 16 = 4 squared</text>
        {PAIRS.map(([a, b], i) => (
          <g key={i} className="hit" style={{ animationDelay: (i * 2) + 's' }}>
            <rect className={i === 0 ? 'hit' : 'cell'} x={40 + i * 130} y="40" width="110" height="46" rx="8" />
            <text className="txt" x={95 + i * 130} y="58">{a} and {b}</text>
            <text className="lbl" x={95 + i * 130} y="76">{i === 2 ? 'parts differ' : 'parts match: square product'}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="118">Walk the tree from the root and count matching square-free parts seen so far</text>
        <text className="lbl" x="220" y="138">Count pairs with equal part, then sum the results</text>
      </svg>
      <div className="cap">Reduce each value to its square-free part; equal parts multiply to a square.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
