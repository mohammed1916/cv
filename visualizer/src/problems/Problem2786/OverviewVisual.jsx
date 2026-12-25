const css = `
.ov2786{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2786 .goal{color:var(--text-dim);font-size:12px}
.ov2786 .stack{display:grid;justify-items:center}
.ov2786 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2786 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2786 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2786 .move{color:var(--primary);font-weight:600;animation:ov2786-move 9s infinite}
.ov2786 .pen{color:var(--text-dim);opacity:0;animation:ov2786-pen 9s infinite}
.ov2786 .s1{animation:ov2786-s1 9s infinite}
.ov2786 .s2{animation:ov2786-s2 9s infinite}
.ov2786 .s3{animation:ov2786-s3 9s infinite}
@keyframes ov2786-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2786-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2786-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2786-move{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2786-pen{0%,50%{opacity:0}60%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2786 *{animation:none!important}.ov2786 .s2,.ov2786 .s3{display:none}.ov2786 .pen{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2786" role="img" aria-label="Moving forward through positions, scoring each value and paying a penalty when parity changes">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start at position 0 with its value</div>
        <div className="s2">Each move forward adds that value, minus a penalty if the parity changes</div>
        <div className="s3">Best score at each position comes from its best earlier position</div>
      </div>
      <div className="row"><span className="c">2</span><span className="move">→ 5 (odd: −x)</span><span className="c">5</span><span className="pen">penalty paid</span></div>
      <div className="goal">Goal: the maximum score reachable from position 0</div>
    </div>
  )
}
