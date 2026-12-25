const css = `
.ov2820{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2820 .goal{color:var(--text-dim);font-size:12px}
.ov2820 .stack{display:grid;justify-items:center}
.ov2820 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2820 .tbl{display:grid;grid-template-columns:80px 90px 90px;gap:3px 8px;font-size:12px}
.ov2820 .tbl b{color:var(--text-dim);font-weight:500}
.ov2820 .win{color:var(--primary);font-weight:600;animation:ov2820-win 9s infinite}
.ov2820 .s1{animation:ov2820-s1 9s infinite}
.ov2820 .s2{animation:ov2820-s2 9s infinite}
.ov2820 .s3{animation:ov2820-s3 9s infinite}
@keyframes ov2820-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2820-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2820-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2820-win{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2820 *{animation:none!important}.ov2820 .s2,.ov2820 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2820" role="img" aria-label="Splitting each voter's single vote equally across their choices, then keeping the tied leaders">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each voter's vote is split equally across their distinct choices</div>
        <div className="s2">Add each candidate's shares</div>
        <div className="s3">Keep the candidates with the highest total</div>
      </div>
      <div className="tbl"><b>voter</b><b>choices</b><b>share each</b><span>v1</span><span>A, B</span><span className="win">0.5</span></div>
      <div className="goal">Goal: the leading candidates, with ties included</div>
    </div>
  )
}
