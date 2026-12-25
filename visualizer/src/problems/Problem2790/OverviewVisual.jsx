const css = `
.ov2790{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2790 .goal{color:var(--text-dim);font-size:12px}
.ov2790 .stack{display:grid;justify-items:center}
.ov2790 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2790 .row{display:flex;gap:6px;align-items:flex-end;font-size:12px}
.ov2790 .g{width:34px;border:1px solid var(--border);border-radius:4px 4px 0 0;background:var(--surface2);text-align:center}
.ov2790 .ok{border-color:var(--primary);background:var(--primary-glow);color:var(--primary);font-weight:600;animation:ov2790-ok 9s infinite}
.ov2790 .s1{animation:ov2790-s1 9s infinite}
.ov2790 .s2{animation:ov2790-s2 9s infinite}
.ov2790 .s3{animation:ov2790-s3 9s infinite}
@keyframes ov2790-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2790-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2790-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2790-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2790 *{animation:none!important}.ov2790 .s2,.ov2790 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2790" role="img" aria-label="Checking whether a number of groups can be formed with lengths increasing by one each time">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Groups must have strictly growing sizes: 1, 2, 3 ...</div>
        <div className="s2">Each group may be filled only with the values it can hold</div>
        <div className="s3">Binary search the number of groups that still fits</div>
      </div>
      <div className="row"><span className="g" style={{height: 30}}>1</span><span className="g ok" style={{height: 52}}>2</span><span className="g ok" style={{height: 70}}>3</span></div>
      <div className="goal">Goal: the largest number of groups with increasing lengths</div>
    </div>
  )
}
