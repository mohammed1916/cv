const css = `
.ov2862{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2862 .goal{color:var(--text-dim);font-size:12px}
.ov2862 .stack{display:grid;justify-items:center}
.ov2862 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2862 .groups{display:flex;gap:10px;font-size:12px}
.ov2862 .g{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
.ov2862 .g span{font-family:monospace}
.ov2862 .best{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2862-best 9s infinite}
.ov2862 .s1{animation:ov2862-s1 9s infinite}
.ov2862 .s2{animation:ov2862-s2 9s infinite}
.ov2862 .s3{animation:ov2862-s3 9s infinite}
@keyframes ov2862-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2862-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2862-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2862-best{0%,60%{opacity:.4}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2862 *{animation:none!important}.ov2862 .s2,.ov2862 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2862" role="img" aria-label="Grouping indices whose products are perfect squares and taking the largest group sum">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Strip square factors from each value to get its key</div>
        <div className="s2">Two indices multiply to a square exactly when their keys match</div>
        <div className="s3">Sum each group and keep the largest total</div>
      </div>
      <div className="groups"><div className="g"><span>key 2</span><span>3 + 12</span></div><div className="g best"><span>key 1</span><span>4 + 9 + 1</span></div></div>
      <div className="goal">Goal: the largest sum from a group of index pairs with square products</div>
    </div>
  )
}
