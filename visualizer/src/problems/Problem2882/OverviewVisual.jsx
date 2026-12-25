const css = `
.ov2882{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2882 .goal{color:var(--text-dim);font-size:12px}
.ov2882 .stack{display:grid;justify-items:center}
.ov2882 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2882 .tbl{display:flex;flex-direction:column;gap:3px;font-size:12px}
.ov2882 .r{display:flex;gap:8px;padding:3px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2882 .dup{color:var(--text-dim);text-decoration:line-through;animation:ov2882-dup 9s infinite}
.ov2882 .s1{animation:ov2882-s1 9s infinite}
.ov2882 .s2{animation:ov2882-s2 9s infinite}
.ov2882 .s3{animation:ov2882-s3 9s infinite}
@keyframes ov2882-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2882-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2882-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2882-dup{0%,30%{opacity:1}40%,100%{opacity:.35}}
@media (prefers-reduced-motion: reduce){.ov2882 *{animation:none!important}.ov2882 .s2,.ov2882 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2882" role="img" aria-label="Keeping the first row for each email address and dropping later repeats">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk the rows in their original order</div>
        <div className="s2">A row whose email was already seen is dropped</div>
        <div className="s3">The first row for each email stays, in order</div>
      </div>
      <div className="tbl"><span className="r"><span>1</span><span>a@x.io</span></span><span className="r dup"><span>2</span><span>a@x.io</span></span><span className="r"><span>3</span><span>b@x.io</span></span></div>
      <div className="goal">Goal: one row per email address, the first occurrence kept</div>
    </div>
  )
}
