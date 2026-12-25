const css = `
.ov2872{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2872 .goal{color:var(--text-dim);font-size:12px}
.ov2872 .stack{display:grid;justify-items:center}
.ov2872 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2872 .tree{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;font-family:monospace}
.ov2872 .n{padding:2px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2872 .cut{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2872-cut 9s infinite}
.ov2872 .s1{animation:ov2872-s1 9s infinite}
.ov2872 .s2{animation:ov2872-s2 9s infinite}
.ov2872 .s3{animation:ov2872-s3 9s infinite}
@keyframes ov2872-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2872-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2872-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2872-cut{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2872 *{animation:none!important}.ov2872 .s2,.ov2872 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2872" role="img" aria-label="Cutting off every subtree whose total is divisible by k, passing other totals upward">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Process the tree from the leaves up, summing each subtree</div>
        <div className="s2">If a subtree's total is divisible by k, cut that edge and count one component</div>
        <div className="s3">Otherwise pass the total to the parent</div>
      </div>
      <div className="tree"><span className="n">root</span><span className="n cut">subtree sum 6 (k = 3) → cut</span></div>
      <div className="goal">Goal: the most components after cutting, each of total divisible by k</div>
    </div>
  )
}
