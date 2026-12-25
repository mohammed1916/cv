const css = `
.ov2797{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2797 .goal{color:var(--text-dim);font-size:12px}
.ov2797 .stack{display:grid;justify-items:center}
.ov2797 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2797 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2797 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2797 .fixed{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2797-fixed 9s infinite}
.ov2797 .hole{border-style:dashed;color:var(--text-dim);animation:ov2797-hole 9s infinite}
.ov2797 .s1{animation:ov2797-s1 9s infinite}
.ov2797 .s2{animation:ov2797-s2 9s infinite}
.ov2797 .s3{animation:ov2797-s3 9s infinite}
@keyframes ov2797-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2797-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2797-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2797-fixed{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2797-hole{0%,50%{opacity:1}60%,100%{opacity:.6}}
@media (prefers-reduced-motion: reduce){.ov2797 *{animation:none!important}.ov2797 .s2,.ov2797 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2797" role="img" aria-label="Fixing some arguments now and leaving placeholder slots for later calls">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Some arguments are fixed now</div>
        <div className="s2">Placeholder slots mark where later arguments go</div>
        <div className="s3">Each later call fills the placeholders in order</div>
      </div>
      <div className="row"><span className="c fixed">a = 1</span><span className="c hole">_</span><span>+ call(3)</span><span>→ fn(1, 3)</span></div>
      <div className="goal">Goal: a partial function that completes the fixed and later arguments</div>
    </div>
  )
}
