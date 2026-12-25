const css = `
.ov2853{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2853 .goal{color:var(--text-dim);font-size:12px}
.ov2853 .stack{display:grid;justify-items:center}
.ov2853 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2853 .tbl{display:grid;grid-template-columns:90px 80px;gap:3px 10px;font-size:12px}
.ov2853 .tbl b{color:var(--text-dim);font-weight:500}
.ov2853 .top{color:var(--primary);font-weight:600;animation:ov2853-top 9s infinite}
.ov2853 .diff{color:var(--primary);font-weight:600;opacity:0;animation:ov2853-diff 9s infinite}
.ov2853 .s1{animation:ov2853-s1 9s infinite}
.ov2853 .s2{animation:ov2853-s2 9s infinite}
.ov2853 .s3{animation:ov2853-s3 9s infinite}
@keyframes ov2853-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2853-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2853-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2853-top{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2853-diff{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2853 *{animation:none!important}.ov2853 .s2,.ov2853 .s3{display:none}.ov2853 .diff{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2853" role="img" aria-label="Top salary in each department and the gap between the two highest">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Group the employee rows by department</div>
        <div className="s2">Find the highest salary inside each group</div>
        <div className="s3">Subtract the lowest group top from the highest</div>
      </div>
      <div className="tbl"><b>department</b><b>top salary</b><span>Ops</span><span className="top">90</span><span>Dev</span><span>72</span></div>
      <div className="diff">difference: 18</div>
      <div className="goal">Goal: one number, the gap between the best and worst department top</div>
    </div>
  )
}
