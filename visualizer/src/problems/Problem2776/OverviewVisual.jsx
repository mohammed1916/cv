const css = `
.ov2776{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2776 .goal{color:var(--text-dim);font-size:12px}
.ov2776 .stack{display:grid;justify-items:center}
.ov2776 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2776 .row{display:flex;gap:8px;align-items:center;font-size:12px}
.ov2776 .box{padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
.ov2776 .ok{color:var(--primary);font-weight:600;opacity:0;animation:ov2776-ok 9s infinite}
.ov2776 .err{color:var(--text-dim);font-weight:600;opacity:0;animation:ov2776-err 9s infinite}
.ov2776 .s1{animation:ov2776-s1 9s infinite}
.ov2776 .s2{animation:ov2776-s2 9s infinite}
.ov2776 .s3{animation:ov2776-s3 9s infinite}
@keyframes ov2776-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2776-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2776-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2776-ok{0%,40%{opacity:0}50%,100%{opacity:1}}
@keyframes ov2776-err{0%,55%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2776 *{animation:none!important}.ov2776 .s2,.ov2776 .s3{display:none}.ov2776 .ok{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2776" role="img" aria-label="Wrapping a callback function so it returns a promise that resolves or rejects">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The original takes a value and a callback</div>
        <div className="s2">The wrapper hands the callback's error to reject and its value to resolve</div>
        <div className="s3">Callers use the promise without touching the callback</div>
      </div>
      <div className="row"><span className="box">fn(x, cb)</span><span className="ok">→ resolve(value)</span><span className="err">→ reject(error)</span></div>
      <div className="goal">Goal: a promise-returning version of the callback function</div>
    </div>
  )
}
