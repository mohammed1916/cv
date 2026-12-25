const css = `
.ov2881{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2881 .goal{color:var(--text-dim);font-size:12px}
.ov2881 .stack{display:grid;justify-items:center}
.ov2881 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2881 .tbl{display:grid;grid-template-columns:repeat(3,80px);gap:3px;font-size:12px;text-align:center}
.ov2881 .tbl span{padding:3px 0;border:1px solid var(--border);border-radius:3px;background:var(--surface2)}
.ov2881 .bonus{border-color:var(--primary);color:var(--primary);font-weight:600;opacity:0;animation:ov2881-bonus 9s infinite}
.ov2881 .s1{animation:ov2881-s1 9s infinite}
.ov2881 .s2{animation:ov2881-s2 9s infinite}
.ov2881 .s3{animation:ov2881-s3 9s infinite}
@keyframes ov2881-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2881-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2881-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2881-bonus{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2881 *{animation:none!important}.ov2881 .s2,.ov2881 .s3{display:none}.ov2881 .bonus{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2881" role="img" aria-label="Adding a bonus column where each employee's value is twice their salary">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read each employee's salary</div>
        <div className="s2">Compute twice the salary for each row</div>
        <div className="s3">Attach the result as a new column</div>
      </div>
      <div className="tbl"><span>name</span><span>salary</span><span className="bonus">bonus</span><span>Ada</span><span>50</span><span className="bonus">100</span></div>
      <div className="goal">Goal: the same table with a bonus column</div>
    </div>
  )
}
