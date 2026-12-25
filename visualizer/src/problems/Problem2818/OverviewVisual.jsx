const css = `
.ov2818{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2818 .goal{color:var(--text-dim);font-size:12px}
.ov2818 .stack{display:grid;justify-items:center}
.ov2818 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2818 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2818 .n{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2818 .pick{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2818-pick 9s infinite}
.ov2818 .s1{animation:ov2818-s1 9s infinite}
.ov2818 .s2{animation:ov2818-s2 9s infinite}
.ov2818 .s3{animation:ov2818-s3 9s infinite}
@keyframes ov2818-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2818-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2818-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2818-pick{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2818 *{animation:none!important}.ov2818 .s2,.ov2818 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2818" role="img" aria-label="Greedy choice of the largest values, scored by how many distinct prime factors each has">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each number has a prime score: its count of distinct prime factors</div>
        <div className="s2">Take the largest remaining number with the smallest prime score first</div>
        <div className="s3">Multiply the chosen numbers' values to reach the answer</div>
      </div>
      <div className="row"><span className="n pick">12</span><span className="n">7</span><span className="n pick">9</span></div>
      <div className="goal">Goal: the maximum score after the allowed operations</div>
    </div>
  )
}
