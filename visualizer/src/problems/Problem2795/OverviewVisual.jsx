const css = `
.ov2795{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2795 .goal{color:var(--text-dim);font-size:12px}
.ov2795 .stack{display:grid;justify-items:center}
.ov2795 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2795 .slots{display:flex;gap:6px;font-size:12px}
.ov2795 .slot{width:70px;padding:4px 0;text-align:center;border:1px dashed var(--border);border-radius:5px;background:var(--surface2)}
.ov2795 .done{border-style:solid;border-color:var(--primary);color:var(--primary);animation:ov2795-done 9s infinite}
.ov2795 .s1{animation:ov2795-s1 9s infinite}
.ov2795 .s2{animation:ov2795-s2 9s infinite}
.ov2795 .s3{animation:ov2795-s3 9s infinite}
@keyframes ov2795-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2795-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2795-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2795-done{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2795 *{animation:none!important}.ov2795 .s2,.ov2795 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2795" role="img" aria-label="Starting several timed tasks together and storing each result at its original index">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">All tasks start together</div>
        <div className="s2">Each result goes into the slot of its original index, not its finishing order</div>
        <div className="s3">The array of results is returned in input order</div>
      </div>
      <div className="slots"><span className="slot done">[0] 4</span><span className="slot">[1] …</span><span className="slot done">[2] 1</span></div>
      <div className="goal">Goal: results in input order, rejected if a task rejects</div>
    </div>
  )
}
