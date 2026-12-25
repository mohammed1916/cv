const css = `
.ov2875{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2875 .goal{color:var(--text-dim);font-size:12px}
.ov2875 .stack{display:grid;justify-items:center}
.ov2875 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2875 .row{display:flex;gap:4px;align-items:center;font-size:12px;font-family:monospace}
.ov2875 .c{padding:3px 6px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2875 .rep{color:var(--text-dim);opacity:.5;animation:ov2875-rep 9s infinite}
.ov2875 .win{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2875-win 9s infinite}
.ov2875 .s1{animation:ov2875-s1 9s infinite}
.ov2875 .s2{animation:ov2875-s2 9s infinite}
.ov2875 .s3{animation:ov2875-s3 9s infinite}
@keyframes ov2875-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2875-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2875-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2875-rep{0%,100%{opacity:.5}50%{opacity:.3}}
@keyframes ov2875-win{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2875 *{animation:none!important}.ov2875 .s2,.ov2875 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2875" role="img" aria-label="Removing whole copies of the array from the target, then finding the shortest window in two copies">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Remove whole copies of the array sum from the target</div>
        <div className="s2">Find the shortest window in two copies with the leftover sum</div>
        <div className="s3">Add the removed copies back as full array lengths</div>
      </div>
      <div className="row"><span className="c rep">[1,2,3]</span><span className="c rep">[1,2,3]</span><span className="c win">2 · 3</span></div>
      <div className="goal">Goal: the shortest subarray of the infinite repetition with the target sum, or -1</div>
    </div>
  )
}
