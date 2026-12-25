const css = `
.ov2695{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2695 .goal{color:var(--text-dim);font-size:12px}
.ov2695 .stack{display:grid;justify-items:center}
.ov2695 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2695 .row{display:flex;gap:10px;align-items:center;font-size:12px}
.ov2695 .arr{padding:4px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
.ov2695 .sum{color:var(--primary);font-weight:600;opacity:0;animation:ov2695-sum 9s infinite}
.ov2695 .s1{animation:ov2695-s1 9s infinite}
.ov2695 .s2{animation:ov2695-s2 9s infinite}
.ov2695 .s3{animation:ov2695-s3 9s infinite}
@keyframes ov2695-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2695-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2695-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2695-sum{0%,35%{opacity:0}45%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2695 *{animation:none!important}.ov2695 .s2,.ov2695 .s3{display:none}.ov2695 .sum{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2695" role="img" aria-label="An array wrapper whose value is the sum of its numbers">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Wrap an array of numbers in an object</div>
        <div className="s2">When the object is used in '+', JavaScript asks for its primitive value</div>
        <div className="s3">valueOf returns the sum of the elements</div>
      </div>
      <div className="row"><span className="arr">[1, 2, 3]</span><span>+</span><span className="arr">[4]</span><span>=</span><span className="sum">10</span></div>
      <div className="goal">Goal: the wrapper behaves like the sum of its numbers</div>
    </div>
  )
}
