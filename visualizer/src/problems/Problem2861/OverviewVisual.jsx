const css = `
.ov2861{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2861 .goal{color:var(--text-dim);font-size:12px}
.ov2861 .stack{display:grid;justify-items:center}
.ov2861 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2861 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2861 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2861 .ok{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2861-ok 9s infinite}
.ov2861 .s1{animation:ov2861-s1 9s infinite}
.ov2861 .s2{animation:ov2861-s2 9s infinite}
.ov2861 .s3{animation:ov2861-s3 9s infinite}
@keyframes ov2861-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2861-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2861-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2861-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2861 *{animation:none!important}.ov2861 .s2,.ov2861 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2861" role="img" aria-label="Binary searching the number of alloys and checking each machine can buy the missing metal within budget">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Binary search the number of alloys to make</div>
        <div className="s2">For a count, check whether some machine can buy the missing metal within budget</div>
        <div className="s3">Feasible counts go higher; infeasible ones go lower</div>
      </div>
      <div className="row"><span className="c">try 5 alloys</span><span className="c ok">machine 2 affords it ✓</span></div>
      <div className="goal">Goal: the maximum number of alloys that can be made</div>
    </div>
  )
}
