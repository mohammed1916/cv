const css = `
.ov2883{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2883 .goal{color:var(--text-dim);font-size:12px}
.ov2883 .stack{display:grid;justify-items:center}
.ov2883 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2883 .tbl{display:flex;flex-direction:column;gap:3px;font-size:12px}
.ov2883 .r{display:flex;gap:8px;padding:3px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2883 .gone{text-decoration:line-through;color:var(--text-dim);animation:ov2883-gone 9s infinite}
.ov2883 .s1{animation:ov2883-s1 9s infinite}
.ov2883 .s2{animation:ov2883-s2 9s infinite}
.ov2883 .s3{animation:ov2883-s3 9s infinite}
@keyframes ov2883-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2883-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2883-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2883-gone{0%,30%{opacity:1}40%,100%{opacity:.35}}
@media (prefers-reduced-motion: reduce){.ov2883 *{animation:none!important}.ov2883 .s2,.ov2883 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2883" role="img" aria-label="Dropping rows whose name is missing and keeping the rest in order">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Check the name of each row</div>
        <div className="s2">A row with a missing name is removed</div>
        <div className="s3">The other rows stay in their original order</div>
      </div>
      <div className="tbl"><span className="r"><span>1</span><span>Mia</span></span><span className="r gone"><span>2</span><span>null</span></span><span className="r"><span>3</span><span>Ken</span></span></div>
      <div className="goal">Goal: the table without rows that have a missing name</div>
    </div>
  )
}
