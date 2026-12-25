const css = `
.ov2826{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2826 .goal{color:var(--text-dim);font-size:12px}
.ov2826 .stack{display:grid;justify-items:center}
.ov2826 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2826 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2826 .c{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2826 .keep{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2826-keep 9s infinite}
.ov2826 .drop{text-decoration:line-through;color:var(--text-dim);opacity:.5}
.ov2826 .s1{animation:ov2826-s1 9s infinite}
.ov2826 .s2{animation:ov2826-s2 9s infinite}
.ov2826 .s3{animation:ov2826-s3 9s infinite}
@keyframes ov2826-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2826-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2826-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2826-keep{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2826 *{animation:none!important}.ov2826 .s2,.ov2826 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2826" role="img" aria-label="Keeping the longest non-decreasing subsequence of values 1 to 3 and deleting the rest">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Values are only 1, 2 or 3</div>
        <div className="s2">Find the longest subsequence that never decreases</div>
        <div className="s3">Delete every other element</div>
      </div>
      <div className="row"><span className="c keep">1</span><span className="c drop">3</span><span className="c keep">2</span><span className="c keep">3</span></div>
      <div className="goal">Goal: the fewest deletions so the rest is non-decreasing</div>
    </div>
  )
}
