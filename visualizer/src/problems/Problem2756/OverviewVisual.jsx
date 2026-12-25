const css = `
.ov2756{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2756 .goal{color:var(--text-dim);font-size:12px}
.ov2756 .stack{display:grid;justify-items:center}
.ov2756 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2756 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2756 .b{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2756 .batch{border-color:var(--primary);color:var(--primary);animation:ov2756-batch 9s infinite}
.ov2756 .sum{color:var(--primary);font-weight:600;opacity:0;animation:ov2756-sum 9s infinite}
.ov2756 .s1{animation:ov2756-s1 9s infinite}
.ov2756 .s2{animation:ov2756-s2 9s infinite}
.ov2756 .s3{animation:ov2756-s3 9s infinite}
@keyframes ov2756-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2756-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2756-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2756-batch{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2756-sum{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2756 *{animation:none!important}.ov2756 .s2,.ov2756 .s3{display:none}.ov2756 .sum{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2756" role="img" aria-label="Splitting values into consecutive batches of at most k and summing each batch">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Cut the list into consecutive chunks of size k</div>
        <div className="s2">The last chunk may be shorter</div>
        <div className="s3">Report each chunk's sum in order</div>
      </div>
      <div className="row"><span className="b batch">2 + 5</span><span className="b">7 + 1</span><span className="b">4</span><span className="sum">→ 7, 8, 4</span></div>
      <div className="goal">Goal: the batch sums in order</div>
    </div>
  )
}
