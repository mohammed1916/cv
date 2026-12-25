const css = `
.ov2755{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2755 .goal{color:var(--text-dim);font-size:12px}
.ov2755 .stack{display:grid;justify-items:center}
.ov2755 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2755 .grid{display:grid;grid-template-columns:80px 90px 90px;gap:3px 8px;font-size:12px}
.ov2755 .grid b{color:var(--text-dim);font-weight:500}
.ov2755 .win{color:var(--primary);font-weight:600;animation:ov2755-win 9s infinite}
.ov2755 .s1{animation:ov2755-s1 9s infinite}
.ov2755 .s2{animation:ov2755-s2 9s infinite}
.ov2755 .s3{animation:ov2755-s3 9s infinite}
@keyframes ov2755-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2755-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2755-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2755-win{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2755 *{animation:none!important}.ov2755 .s2,.ov2755 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2755" role="img" aria-label="Deep merging two objects, recursing into shared object keys and letting the second value win otherwise">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Copy the first object</div>
        <div className="s2">For a key in both, recurse when both values are objects</div>
        <div className="s3">Otherwise the second object's value wins</div>
      </div>
      <div className="grid"><b>key</b><b>first</b><b>second</b><span>a</span><span>{'{x:1}'}</span><span>{'{y:2}'}</span><span>b</span><span>3</span><span className="win">4</span></div>
      <div className="goal">Goal: one merged object, with nested objects merged the same way</div>
    </div>
  )
}
