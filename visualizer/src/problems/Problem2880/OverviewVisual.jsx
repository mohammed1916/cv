const css = `
.ov2880{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2880 .goal{color:var(--text-dim);font-size:12px}
.ov2880 .stack{display:grid;justify-items:center}
.ov2880 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2880 .tbl{display:grid;grid-template-columns:repeat(3,80px);gap:3px;font-size:12px;text-align:center}
.ov2880 .tbl span{padding:3px 0;border:1px solid var(--border);border-radius:3px;background:var(--surface2)}
.ov2880 .keepc{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2880-keep 9s infinite}
.ov2880 .dim{opacity:.35}
.ov2880 .s1{animation:ov2880-s1 9s infinite}
.ov2880 .s2{animation:ov2880-s2 9s infinite}
.ov2880 .s3{animation:ov2880-s3 9s infinite}
@keyframes ov2880-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2880-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2880-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2880-keep{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2880 *{animation:none!important}.ov2880 .s2,.ov2880 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2880" role="img" aria-label="Selecting the name and age columns for the one row whose id matches">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Find the row whose student_id matches</div>
        <div className="s2">Keep only the name and age columns of that row</div>
        <div className="s3">Drop the id column from the result</div>
      </div>
      <div className="tbl"><span className="dim">student_id</span><span className="keepc">name</span><span className="keepc">age</span><span className="dim">101</span><span className="keepc">Lee</span><span className="keepc">19</span></div>
      <div className="goal">Goal: the name and age columns for student 101</div>
    </div>
  )
}
