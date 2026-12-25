const css = `
.ov2782{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2782 .goal{color:var(--text-dim);font-size:12px}
.ov2782 .stack{display:grid;justify-items:center}
.ov2782 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2782 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2782 .c{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2782 .rep{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2782-rep 9s infinite}
.ov2782 .ans{color:var(--primary);font-weight:600;opacity:0;animation:ov2782-ans 9s infinite}
.ov2782 .s1{animation:ov2782-s1 9s infinite}
.ov2782 .s2{animation:ov2782-s2 9s infinite}
.ov2782 .s3{animation:ov2782-s3 9s infinite}
@keyframes ov2782-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2782-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2782-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2782-rep{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2782-ans{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2782 *{animation:none!important}.ov2782 .s2,.ov2782 .s3{display:none}.ov2782 .ans{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2782" role="img" aria-label="Comparing each element with one representative per category and merging on a yes answer">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Keep one representative for each category found so far</div>
        <div className="s2">Compare the new element with representatives; a yes merges it into that category</div>
        <div className="s3">If no representative matches, the element opens a new category</div>
      </div>
      <div className="row"><span className="c rep">a</span><span className="c">b</span><span className="c rep">c</span><span className="ans">categories: 2</span></div>
      <div className="goal">Goal: the number of distinct categories using only the compare test</div>
    </div>
  )
}
