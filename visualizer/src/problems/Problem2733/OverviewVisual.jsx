const css = `
.ov2733{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2733 .goal{color:var(--text-dim);font-size:12px}
.ov2733 .stack{display:grid;justify-items:center}
.ov2733 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2733 .row{display:flex;gap:6px;align-items:flex-end;font-size:12px}
.ov2733 .b{width:34px;border:1px solid var(--border);border-radius:4px 4px 0 0;background:var(--surface2);text-align:center;padding-top:2px}
.ov2733 .pick{border-color:var(--primary);background:var(--primary-glow);color:var(--primary);animation:ov2733-pick 9s infinite}
.ov2733 .s1{animation:ov2733-s1 9s infinite}
.ov2733 .s2{animation:ov2733-s2 9s infinite}
.ov2733 .s3{animation:ov2733-s3 9s infinite}
@keyframes ov2733-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2733-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2733-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2733-pick{0%,55%{opacity:.35}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2733 *{animation:none!important}.ov2733 .s2,.ov2733 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2733" role="img" aria-label="Picking a value that is neither the smallest nor the largest">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Find the minimum and the maximum of the array</div>
        <div className="s2">Any other value is neither of them</div>
        <div className="s3">Return one such value; the test is a quick scan</div>
      </div>
      <div className="row"><span className="b" style={{height: 30}}>1</span><span className="b pick" style={{height: 52}}>3</span><span className="b" style={{height: 70}}>5</span><span className="b" style={{height: 40}}>2</span></div>
      <div className="goal">Goal: return an element that is not the minimum or the maximum</div>
    </div>
  )
}
