const css = `
.ov2804{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2804 .goal{color:var(--text-dim);font-size:12px}
.ov2804 .stack{display:grid;justify-items:center}
.ov2804 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2804 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2804 .c{width:32px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2804 .cur{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2804-cur 9s infinite}
.ov2804 .s1{animation:ov2804-s1 9s infinite}
.ov2804 .s2{animation:ov2804-s2 9s infinite}
.ov2804 .s3{animation:ov2804-s3 9s infinite}
@keyframes ov2804-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2804-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2804-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2804-cur{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2804 *{animation:none!important}.ov2804 .s2,.ov2804 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2804" role="img" aria-label="Calling a callback once per element with its value and index, and returning nothing">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Visit each element in order</div>
        <div className="s2">Call the callback with the value and its index</div>
        <div className="s3">The method itself returns nothing</div>
      </div>
      <div className="row"><span className="c cur">v=5, i=0</span><span className="c">v=7, i=1</span><span className="c">v=9, i=2</span></div>
      <div className="goal">Goal: the callback runs once for each element, with no return value</div>
    </div>
  )
}
