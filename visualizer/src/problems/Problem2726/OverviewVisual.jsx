const css = `
.ov2726{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2726 .goal{color:var(--text-dim);font-size:12px}
.ov2726 .stack{display:grid;justify-items:center}
.ov2726 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2726 .chain{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2726 .v{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2726 .acc{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2726-acc 9s infinite}
.ov2726 .err{color:var(--text-dim);opacity:0;animation:ov2726-err 9s infinite}
.ov2726 .s1{animation:ov2726-s1 9s infinite}
.ov2726 .s2{animation:ov2726-s2 9s infinite}
.ov2726 .s3{animation:ov2726-s3 9s infinite}
@keyframes ov2726-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2726-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2726-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2726-acc{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2726-err{0%,55%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2726 *{animation:none!important}.ov2726 .s2,.ov2726 .s3{display:none}.ov2726 .err{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2726" role="img" aria-label="Chaining calculator methods that each update one running value and refuse division by zero">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start the running value at the given number</div>
        <div className="s2">Each method returns the calculator, so the next one acts on the updated value</div>
        <div className="s3">Dividing by zero is refused with an error</div>
      </div>
      <div className="chain"><span className="v acc">10</span><span>.add(5)</span><span className="v acc">15</span><span>.divide(0)</span><span className="err">throws</span></div>
      <div className="goal">Goal: the final value of the chain, or an error on division by zero</div>
    </div>
  )
}
