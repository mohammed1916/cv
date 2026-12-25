const css = `
.ov2873{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2873 .goal{color:var(--text-dim);font-size:12px}
.ov2873 .stack{display:grid;justify-items:center}
.ov2873 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2873 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2873 .c{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2873 .i{border-color:var(--primary);color:var(--primary);animation:ov2873-i 9s infinite}
.ov2873 .j{border-color:var(--primary);color:var(--primary);animation:ov2873-j 9s infinite}
.ov2873 .k{border-color:var(--primary);color:var(--primary);animation:ov2873-k 9s infinite}
.ov2873 .s1{animation:ov2873-s1 9s infinite}
.ov2873 .s2{animation:ov2873-s2 9s infinite}
.ov2873 .s3{animation:ov2873-s3 9s infinite}
@keyframes ov2873-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2873-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2873-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2873-i{0%,20%{opacity:.3}30%,100%{opacity:1}}
@keyframes ov2873-j{0%,40%{opacity:.3}50%,100%{opacity:1}}
@keyframes ov2873-k{0%,60%{opacity:.3}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2873 *{animation:none!important}.ov2873 .s2,.ov2873 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2873" role="img" aria-label="Summing the triple products of i less than j less than k with a running maximum">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Fix the middle index j while scanning</div>
        <div className="s2">Track the largest value before j, and the largest after it</div>
        <div className="s3">The triple (i, j, k) scores (nums[i] - nums[j]) times nums[k]</div>
      </div>
      <div className="row"><span className="c i">i</span><span className="c j">j</span><span className="c k">k</span></div>
      <div className="goal">Goal: the largest value over all valid triples</div>
    </div>
  )
}
