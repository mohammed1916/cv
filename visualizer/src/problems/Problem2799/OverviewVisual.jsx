const css = `
.ov2799{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2799 .goal{color:var(--text-dim);font-size:12px}
.ov2799 .stack{display:grid;justify-items:center}
.ov2799 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2799 .str{display:flex;gap:4px;font-family:monospace;font-size:14px}
.ov2799 .c{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2799 .win{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2799-win 9s infinite}
.ov2799 .s1{animation:ov2799-s1 9s infinite}
.ov2799 .s2{animation:ov2799-s2 9s infinite}
.ov2799 .s3{animation:ov2799-s3 9s infinite}
@keyframes ov2799-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2799-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2799-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2799-win{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2799 *{animation:none!important}.ov2799 .s2,.ov2799 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2799" role="img" aria-label="Finding the shortest window that holds every distinct value and counting longer ends">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Find the shortest window from each start that holds every distinct value</div>
        <div className="s2">Any longer end from that start also works</div>
        <div className="s3">Add the count of valid ends for each start</div>
      </div>
      <div className="str"><span className="c win">1</span><span className="c win">2</span><span className="c win">1</span><span className="c">3</span></div>
      <div className="goal">Goal: the number of complete subarrays</div>
    </div>
  )
}
