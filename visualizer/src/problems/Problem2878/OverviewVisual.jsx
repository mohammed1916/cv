const css = `
.ov2878{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2878 .goal{color:var(--text-dim);font-size:12px}
.ov2878 .stack{display:grid;justify-items:center}
.ov2878 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2878 .row{display:flex;gap:10px;align-items:center;font-size:13px;font-family:monospace}
.ov2878 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2878 .pair{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2878-pair 9s infinite}
.ov2878 .s1{animation:ov2878-s1 9s infinite}
.ov2878 .s2{animation:ov2878-s2 9s infinite}
.ov2878 .s3{animation:ov2878-s3 9s infinite}
@keyframes ov2878-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2878-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2878-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2878-pair{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2878 *{animation:none!important}.ov2878 .s2,.ov2878 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2878" role="img" aria-label="Reporting a table size as a pair of row count and column count">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Count the rows of the table</div>
        <div className="s2">Count the columns of the table</div>
        <div className="s3">Return them as one pair, rows first</div>
      </div>
      <div className="row"><span className="c">3 rows</span><span className="c">4 columns</span><span className="pair">[3, 4]</span></div>
      <div className="goal">Goal: the size of the table as [rows, columns]</div>
    </div>
  )
}
