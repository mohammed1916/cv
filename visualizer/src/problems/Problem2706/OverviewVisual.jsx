const css = `
.ov2706{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2706 .goal{color:var(--text-dim);font-size:12px}
.ov2706 .stack{display:grid;justify-items:center}
.ov2706 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2706 .prices{display:flex;gap:6px;font-size:12px}
.ov2706 .p{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2706 .pick{border-color:var(--primary);color:var(--primary);animation:ov2706-pick 9s infinite}
.ov2706 .sum{font-size:13px;color:var(--primary);font-weight:600;opacity:0;animation:ov2706-sum 9s infinite}
.ov2706 .s1{animation:ov2706-s1 9s infinite}
.ov2706 .s2{animation:ov2706-s2 9s infinite}
.ov2706 .s3{animation:ov2706-s3 9s infinite}
@keyframes ov2706-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2706-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2706-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2706-pick{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2706-sum{0%,55%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2706 *{animation:none!important}.ov2706 .s2,.ov2706 .s3{display:none}.ov2706 .sum{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2706" role="img" aria-label="Choosing the two cheapest chocolates and keeping the leftover money">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Find the two smallest prices in the list</div>
        <div className="s2">Add them together; that is the cost of buying two</div>
        <div className="s3">Leftover = money − cost, or the original money if that goes negative</div>
      </div>
      <div className="prices"><span className="p pick">1</span><span className="p">4</span><span className="p pick">2</span><span className="p">7</span></div>
      <div className="sum">1 + 2 = 3 spent</div>
      <div className="goal">Goal: the money left after buying exactly two chocolates</div>
    </div>
  )
}
