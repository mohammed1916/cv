// Overview visual for Problem 3749: evaluate a nested add, sub, mul or div expression from the inside out.
const GOAL = 'Evaluate a nested expression from the innermost group outward'

export default function OverviewVisual() {
  return (
    <div className="ov3749" role="img" aria-label={GOAL}>
      <style>{`
.ov3749{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3749 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3749 .cell{fill:var(--surface);stroke:var(--border)}
.ov3749 .inner{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3749-in 8s steps(1,end) infinite;opacity:.3}
.ov3749 .outer{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3749-out 8s steps(1,end) infinite;opacity:.3}
@keyframes ov3749-in{0%,25%{opacity:1}30%,100%{opacity:.3}}
@keyframes ov3749-out{0%,50%{opacity:.3}55%,100%{opacity:1}}
.ov3749 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3749 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3749 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3749 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3749 *{animation:none!important}.ov3749 .inner,.ov3749 .outer{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">add(2, mul(3, 4)) is read from the inside out</text>
        <rect className="inner" x="250" y="40" width="120" height="34" rx="6" />
        <text className="txt" x="310" y="57">mul(3, 4) = 12</text>
        <rect className="outer" x="40" y="34" width="340" height="46" rx="8" />
        <text className="txt" x="90" y="57">add(2, ...)</text>
        <text className="lbl" x="220" y="106">Innermost group resolves first; its value replaces the group</text>
        <text className="lbl" x="220" y="128">Then 2 + 12 = 14 is the final answer</text>
      </svg>
      <div className="cap">Each parenthesised group is resolved first, then its value feeds the next operation outward.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
