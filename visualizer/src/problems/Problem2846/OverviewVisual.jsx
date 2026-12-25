const css = `
.ov2846{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2846 .goal{color:var(--text-dim);font-size:12px}
.ov2846 .stack{display:grid;justify-items:center}
.ov2846 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2846 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2846 .e{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2846 .best{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2846-best 9s infinite}
.ov2846 .s1{animation:ov2846-s1 9s infinite}
.ov2846 .s2{animation:ov2846-s2 9s infinite}
.ov2846 .s3{animation:ov2846-s3 9s infinite}
@keyframes ov2846-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2846-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2846-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2846-best{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2846 *{animation:none!important}.ov2846 .s2,.ov2846 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2846" role="img" aria-label="Along a query path, finding the most common edge weight so the other edges are changed once">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each query asks about the path between two nodes</div>
        <div className="s2">Count the edge weights along the path</div>
        <div className="s3">The most common weight is kept; every other edge costs one change</div>
      </div>
      <div className="row"><span className="e best">w=2</span><span className="e">w=2</span><span className="e">w=5</span><span>→ 1 change</span></div>
      <div className="goal">Goal: the fewest edge changes so every path edge has the same weight</div>
    </div>
  )
}
