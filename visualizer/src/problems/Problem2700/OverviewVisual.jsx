const css = `
.ov2700{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2700 .goal{color:var(--text-dim);font-size:12px}
.ov2700 .stack{display:grid;justify-items:center}
.ov2700 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2700 .grid{display:grid;grid-template-columns:60px 90px 90px;gap:3px 8px;font-size:12px}
.ov2700 .grid b{color:var(--text-dim);font-weight:500}
.ov2700 .diff{color:var(--primary);font-weight:600;animation:ov2700-diff 9s infinite;opacity:.25}
.ov2700 .s1{animation:ov2700-s1 9s infinite}
.ov2700 .s2{animation:ov2700-s2 9s infinite}
.ov2700 .s3{animation:ov2700-s3 9s infinite}
@keyframes ov2700-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2700-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2700-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2700-diff{0%,50%{opacity:.25}60%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2700 *{animation:none!important}.ov2700 .s2,.ov2700 .s3{display:none}.ov2700 .diff{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2700" role="img" aria-label="Comparing two objects key by key and keeping only the differences">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk the keys of both objects side by side</div>
        <div className="s2">Equal values are dropped; nested objects are compared inside</div>
        <div className="s3">Each changed key maps to [old, new]</div>
      </div>
      <div className="grid">
        <b>key</b><b>obj1</b><b>obj2</b>
        <span>a</span><span>1</span><span>1</span>
        <span>b</span><span>2</span><span className="diff">3</span>
      </div>
      <div className="goal">Goal: a result holding only the keys whose values differ</div>
    </div>
  )
}
