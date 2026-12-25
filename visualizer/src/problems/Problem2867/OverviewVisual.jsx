const css = `
.ov2867{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2867 .goal{color:var(--text-dim);font-size:12px}
.ov2867 .stack{display:grid;justify-items:center}
.ov2867 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2867 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2867 .n{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2867 .prime{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2867-prime 9s infinite}
.ov2867 .s1{animation:ov2867-s1 9s infinite}
.ov2867 .s2{animation:ov2867-s2 9s infinite}
.ov2867 .s3{animation:ov2867-s3 9s infinite}
@keyframes ov2867-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2867-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2867-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2867-prime{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2867 *{animation:none!important}.ov2867 .s2,.ov2867 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2867" role="img" aria-label="Counting paths with exactly one prime node by walking outward from each node">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Mark the prime nodes with a sieve</div>
        <div className="s2">From each node, walk outward while counting primes on the path</div>
        <div className="s3">A path is valid when exactly one of its nodes is prime</div>
      </div>
      <div className="row"><span className="n">4</span><span className="n prime">3</span><span className="n">6</span></div>
      <div className="goal">Goal: the number of paths with exactly one prime node</div>
    </div>
  )
}
