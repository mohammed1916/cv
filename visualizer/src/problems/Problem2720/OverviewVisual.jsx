const css = `
.ov2720{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2720 .goal{color:var(--text-dim);font-size:12px}
.ov2720 .stack{display:grid;justify-items:center}
.ov2720 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2720 .tbl{display:grid;grid-template-columns:70px 110px;gap:3px 10px;font-size:12px}
.ov2720 .tbl b{color:var(--text-dim);font-weight:500}
.ov2720 .pct{color:var(--primary);font-weight:600;opacity:0;animation:ov2720-pct 9s infinite}
.ov2720 .s1{animation:ov2720-s1 9s infinite}
.ov2720 .s2{animation:ov2720-s2 9s infinite}
.ov2720 .s3{animation:ov2720-s3 9s infinite}
@keyframes ov2720-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2720-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2720-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2720-pct{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2720 *{animation:none!important}.ov2720 .s2,.ov2720 .s3{display:none}.ov2720 .pct{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2720" role="img" aria-label="Counting friend links in both directions for each user and dividing by the user count">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each friendship row links two users in both directions</div>
        <div className="s2">Count how many distinct friends each user has</div>
        <div className="s3">Divide each count by the number of distinct users, then round</div>
      </div>
      <div className="tbl"><b>user</b><b>friends</b><span>A</span><span>2</span><span>B</span><span>1</span></div>
      <div className="pct">users: 3 → A = 66.67%</div>
      <div className="goal">Goal: one percentage per user</div>
    </div>
  )
}
