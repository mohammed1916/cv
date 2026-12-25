const css = `
.ov2754{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2754 .goal{color:var(--text-dim);font-size:12px}
.ov2754 .stack{display:grid;justify-items:center}
.ov2754 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2754 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2754 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2754 .arg{color:var(--primary);font-weight:600;opacity:0;animation:ov2754-arg 9s infinite}
.ov2754 .s1{animation:ov2754-s1 9s infinite}
.ov2754 .s2{animation:ov2754-s2 9s infinite}
.ov2754 .s3{animation:ov2754-s3 9s infinite}
@keyframes ov2754-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2754-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2754-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2754-arg{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2754 *{animation:none!important}.ov2754 .s2,.ov2754 .s3{display:none}.ov2754 .arg{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2754" role="img" aria-label="Binding a function to a context, with later call arguments appended after the bound ones">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Bind fixes this and the leading arguments now</div>
        <div className="s2">Each later call appends its own arguments after the bound ones</div>
        <div className="s3">The bound function returns the original result</div>
      </div>
      <div className="row"><span className="c">bound(1)</span><span>(2, 3)</span><span className="arg">→ fn(1, 2, 3)</span></div>
      <div className="goal">Goal: a new function that always runs with the given context and leading arguments</div>
    </div>
  )
}
