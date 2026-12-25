const css = `
.ov2742{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2742 .goal{color:var(--text-dim);font-size:12px}
.ov2742 .stack{display:grid;justify-items:center}
.ov2742 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2742 .walls{display:flex;gap:4px;font-size:12px}
.ov2742 .w{width:44px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2742 .paid{border-color:var(--primary);color:var(--primary);animation:ov2742-paid 9s infinite}
.ov2742 .free{border-style:dashed;color:var(--text-dim);animation:ov2742-free 9s infinite}
.ov2742 .s1{animation:ov2742-s1 9s infinite}
.ov2742 .s2{animation:ov2742-s2 9s infinite}
.ov2742 .s3{animation:ov2742-s3 9s infinite}
@keyframes ov2742-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2742-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2742-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2742-paid{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2742-free{0%,50%{opacity:1}60%,100%{opacity:.5}}
@media (prefers-reduced-motion: reduce){.ov2742 *{animation:none!important}.ov2742 .s2,.ov2742 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2742" role="img" aria-label="Choosing paid walls that cover themselves plus the time-matched free walls">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each wall has a paint cost and a painting time</div>
        <div className="s2">A paid wall also covers that many other walls for free</div>
        <div className="s3">Choose the cheapest set that covers every wall</div>
      </div>
      <div className="walls"><span className="w paid">wall 1 · 3</span><span className="w free">wall 2</span><span className="w free">wall 3</span></div>
      <div className="goal">Goal: the minimum cost to paint all walls</div>
    </div>
  )
}
