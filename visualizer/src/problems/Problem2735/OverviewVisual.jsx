const css = `
.ov2735{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2735 .goal{color:var(--text-dim);font-size:12px}
.ov2735 .stack{display:grid;justify-items:center}
.ov2735 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2735 .row{display:flex;gap:6px;font-size:12px}
.ov2735 .c{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2735 .rot{animation:ov2735-rot 9s ease-in-out infinite}
.ov2735 .cost{color:var(--primary);font-weight:600;opacity:0;animation:ov2735-cost 9s infinite}
.ov2735 .s1{animation:ov2735-s1 9s infinite}
.ov2735 .s2{animation:ov2735-s2 9s infinite}
.ov2735 .s3{animation:ov2735-s3 9s infinite}
@keyframes ov2735-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2735-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2735-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2735-rot{0%,30%{transform:translateX(0)}60%,100%{transform:translateX(36px)}}
@keyframes ov2735-cost{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2735 *{animation:none!important}.ov2735 .s2,.ov2735 .s3{display:none}.ov2735 .cost{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2735" role="img" aria-label="Rotating the chocolate types one step for a fixed cost and buying the cheapest types">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each type has a buy cost, and each rotation shifts every type by one index</div>
        <div className="s2">Track the cheapest cost for each type over the rotations taken so far</div>
        <div className="s3">Total = rotation count times rotation cost + the cheapest buys that cover all types</div>
      </div>
      <div className="row"><span className="c rot">A</span><span className="c">B</span><span className="c">C</span></div>
      <div className="cost">rotations cost 3 each</div>
      <div className="goal">Goal: the minimum total cost to collect every type</div>
    </div>
  )
}
