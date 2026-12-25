const css = `
.ov2877{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2877 .goal{color:var(--text-dim);font-size:12px}
.ov2877 .stack{display:grid;justify-items:center}
.ov2877 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2877 .tbl{display:grid;grid-template-columns:repeat(3,70px);gap:3px;font-size:12px;text-align:center}
.ov2877 .tbl span{padding:3px 0;border:1px solid var(--border);border-radius:3px;background:var(--surface2)}
.ov2877 .hd{color:var(--text-dim);font-weight:500}
.ov2877 .row1{border-color:var(--primary);color:var(--primary);animation:ov2877-row 9s infinite}
.ov2877 .s1{animation:ov2877-s1 9s infinite}
.ov2877 .s2{animation:ov2877-s2 9s infinite}
.ov2877 .s3{animation:ov2877-s3 9s infinite}
@keyframes ov2877-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2877-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2877-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2877-row{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2877 *{animation:none!important}.ov2877 .s2,.ov2877 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2877" role="img" aria-label="Building a table from a list of rows, where each row keeps its own position in the list">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The input is a list of rows, each a list of values</div>
        <div className="s2">Column names are given separately and assigned by position</div>
        <div className="s3">The result is a table with one row per input row</div>
      </div>
      <div className="tbl"><span className="hd">name</span><span className="hd">age</span><span className="hd">city</span><span className="row1">Ana</span><span className="row1">21</span><span className="row1">Oslo</span></div>
      <div className="goal">Goal: a DataFrame built from the rows and column names</div>
    </div>
  )
}
