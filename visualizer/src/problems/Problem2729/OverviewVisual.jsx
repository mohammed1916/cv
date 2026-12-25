const css = `
.ov2729{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2729 .goal{color:var(--text-dim);font-size:12px}
.ov2729 .stack{display:grid;justify-items:center}
.ov2729 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2729 .join{display:flex;gap:4px;align-items:center;font-size:14px;font-family:monospace}
.ov2729 .d{padding:3px 6px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2729 .sum{color:var(--primary);font-weight:600;opacity:0;animation:ov2729-sum 9s infinite}
.ov2729 .s1{animation:ov2729-s1 9s infinite}
.ov2729 .s2{animation:ov2729-s2 9s infinite}
.ov2729 .s3{animation:ov2729-s3 9s infinite}
@keyframes ov2729-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2729-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2729-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2729-sum{0%,55%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2729 *{animation:none!important}.ov2729 .s2,.ov2729 .s3{display:none}.ov2729 .sum{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2729" role="img" aria-label="Joining n with its digits and checking the three concatenated numbers">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Write n, 2n and 3n one after another</div>
        <div className="s2">Check the joined string: every digit 1 to 9 must appear exactly once</div>
        <div className="s3">If so, n is fascinating</div>
      </div>
      <div className="join"><span className="d">192</span><span className="d">384</span><span className="d">576</span><span className="sum">→ digits 1..9 once ✓</span></div>
      <div className="goal">Goal: true when n, 2n and 3n together use each digit 1 to 9 once</div>
    </div>
  )
}
