const css = `
.ov2858{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2858 .goal{color:var(--text-dim);font-size:12px}
.ov2858 .stack{display:grid;justify-items:center}
.ov2858 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2858 .row{display:flex;gap:8px;align-items:center;font-size:12px}
.ov2858 .n{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2858 .root{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2858-root 9s infinite}
.ov2858 .s1{animation:ov2858-s1 9s infinite}
.ov2858 .s2{animation:ov2858-s2 9s infinite}
.ov2858 .s3{animation:ov2858-s3 9s infinite}
@keyframes ov2858-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2858-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2858-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2858-root{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2858 *{animation:none!important}.ov2858 .s2,.ov2858 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2858" role="img" aria-label="Counting reversals for one root, then moving the root across each edge and adjusting the count by one">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Count the edges that point against the root for one root</div>
        <div className="s2">Move the root across an edge: that edge's direction flips in the count</div>
        <div className="s3">Each node's answer is the root count adjusted by one step</div>
      </div>
      <div className="row"><span className="n root">0</span><span>—</span><span className="n">1</span><span>—</span><span className="n">2</span></div>
      <div className="goal">Goal: for each node, the fewest reversals so it can reach every other node</div>
    </div>
  )
}
