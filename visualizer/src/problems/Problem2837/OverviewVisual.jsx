const css = `
.ov2837{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2837 .goal{color:var(--text-dim);font-size:12px}
.ov2837 .stack{display:grid;justify-items:center}
.ov2837 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2837 .tbl{display:grid;grid-template-columns:70px 110px;gap:3px 10px;font-size:12px}
.ov2837 .tbl b{color:var(--text-dim);font-weight:500}
.ov2837 .none{color:var(--text-dim);font-style:italic}
.ov2837 .sum{color:var(--primary);font-weight:600;opacity:0;animation:ov2837-sum 9s infinite}
.ov2837 .s1{animation:ov2837-s1 9s infinite}
.ov2837 .s2{animation:ov2837-s2 9s infinite}
.ov2837 .s3{animation:ov2837-s3 9s infinite}
@keyframes ov2837-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2837-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2837-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2837-sum{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2837 *{animation:none!important}.ov2837 .s2,.ov2837 .s3{display:none}.ov2837 .sum{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2837" role="img" aria-label="Left-joining rides onto users so riders and non-riders both appear, then summing distances">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start from the users table so everyone appears</div>
        <div className="s2">Join each user's rides; a user with no rides gets an empty match</div>
        <div className="s3">Sum the distance per user, treating empty as zero</div>
      </div>
      <div className="tbl"><b>user</b><b>total distance</b><span>u1</span><span>12</span><span>u2</span><span className="none">0 (no rides)</span></div>
      <div className="sum">2 users listed, one with no rides</div>
      <div className="goal">Goal: total distance travelled for each user, including those with none</div>
    </div>
  )
}
