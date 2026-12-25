const css = `
.ov2772{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2772 .goal{color:var(--text-dim);font-size:12px}
.ov2772 .stack{display:grid;justify-items:center}
.ov2772 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2772 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2772 .c{width:34px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2772 .now{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2772-now 9s infinite}
.ov2772 .s1{animation:ov2772-s1 9s infinite}
.ov2772 .s2{animation:ov2772-s2 9s infinite}
.ov2772 .s3{animation:ov2772-s3 9s infinite}
@keyframes ov2772-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2772-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2772-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2772-now{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2772 *{animation:none!important}.ov2772 .s2,.ov2772 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2772" role="img" aria-label="Sweeping left to right and starting operations only where a position still needs lowering">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each position must be lowered to zero by the operations covering it</div>
        <div className="s2">Sweep left to right; start an operation only when the current value still needs it</div>
        <div className="s3">If a value cannot be brought to zero, the answer is false</div>
      </div>
      <div className="row"><span className="c">2</span><span className="c now">1</span><span className="c">0</span><span>→ start an op here</span></div>
      <div className="goal">Goal: true if every element can be made zero with the operations</div>
    </div>
  )
}
