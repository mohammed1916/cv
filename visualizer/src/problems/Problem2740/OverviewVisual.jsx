const css = `
.ov2740{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2740 .goal{color:var(--text-dim);font-size:12px}
.ov2740 .stack{display:grid;justify-items:center}
.ov2740 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2740 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2740 .v{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2740 .gap{width:46px;height:2px;background:var(--primary);opacity:.25;animation:ov2740-gap 9s infinite}
.ov2740 .ans{color:var(--primary);font-weight:600;opacity:0;animation:ov2740-ans 9s infinite}
.ov2740 .s1{animation:ov2740-s1 9s infinite}
.ov2740 .s2{animation:ov2740-s2 9s infinite}
.ov2740 .s3{animation:ov2740-s3 9s infinite}
@keyframes ov2740-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2740-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2740-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2740-gap{0%,30%{opacity:.25}40%,100%{opacity:1}}
@keyframes ov2740-ans{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2740 *{animation:none!important}.ov2740 .s2,.ov2740 .s3{display:none}.ov2740 .ans,.ov2740 .gap{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2740" role="img" aria-label="Sorting numbers and cutting between neighbours at the smallest gap">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort the numbers into order</div>
        <div className="s2">Any cut separates two neighbours, so try each neighbouring gap</div>
        <div className="s3">The smallest gap is the partition value</div>
      </div>
      <div className="row"><span className="v">1</span><span className="v">3</span><span className="gap" /><span className="v">4</span><span className="v">9</span></div>
      <div className="ans">gap 4 − 3 = 1 → value 1</div>
      <div className="goal">Goal: the smallest possible |max − min| of the two parts</div>
    </div>
  )
}
