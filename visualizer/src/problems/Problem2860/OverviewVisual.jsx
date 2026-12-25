const css = `
.ov2860{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2860 .goal{color:var(--text-dim);font-size:12px}
.ov2860 .stack{display:grid;justify-items:center}
.ov2860 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2860 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2860 .c{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2860 .sel{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2860-sel 9s infinite}
.ov2860 .s1{animation:ov2860-s1 9s infinite}
.ov2860 .s2{animation:ov2860-s2 9s infinite}
.ov2860 .s3{animation:ov2860-s3 9s infinite}
@keyframes ov2860-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2860-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2860-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2860-sel{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2860 *{animation:none!important}.ov2860 .s2,.ov2860 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2860" role="img" aria-label="Choosing a group where selected students need fewer picks than their value and unselected need more">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort the students by their value</div>
        <div className="s2">Try each group size; a selected student needs the group smaller than their value</div>
        <div className="s3">A group size that fits everyone is a valid choice</div>
      </div>
      <div className="row"><span className="c sel">2</span><span className="c">4</span><span className="c sel">3</span></div>
      <div className="goal">Goal: the number of ways to pick a group so every student is happy</div>
    </div>
  )
}
