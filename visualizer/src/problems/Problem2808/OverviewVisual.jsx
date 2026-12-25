const css = `
.ov2808{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2808 .goal{color:var(--text-dim);font-size:12px}
.ov2808 .stack{display:grid;justify-items:center}
.ov2808 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2808 .ring{display:flex;gap:6px;font-size:13px}
.ov2808 .c{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2808 .spread{border-color:var(--primary);color:var(--primary);animation:ov2808-spread 9s infinite}
.ov2808 .s1{animation:ov2808-s1 9s infinite}
.ov2808 .s2{animation:ov2808-s2 9s infinite}
.ov2808 .s3{animation:ov2808-s3 9s infinite}
@keyframes ov2808-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2808-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2808-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2808-spread{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2808 *{animation:none!important}.ov2808 .s2,.ov2808 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2808" role="img" aria-label="Circular array where each second every cell copies a neighbour value">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each second, every cell may take the value of itself or a circular neighbour</div>
        <div className="s2">A value spreads one cell further in each second, all cells at once</div>
        <div className="s3">Find the fewest seconds until every cell holds the same value</div>
      </div>
      <div className="ring"><span className="c spread">1</span><span className="c">3</span><span className="c">3</span><span className="c">1</span></div>
      <div className="goal">Goal: the minimum number of seconds to make the circle equal</div>
    </div>
  )
}
