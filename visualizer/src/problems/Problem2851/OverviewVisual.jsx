const css = `
.ov2851{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2851 .goal{color:var(--text-dim);font-size:12px}
.ov2851 .stack{display:grid;justify-items:center}
.ov2851 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2851 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2851 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2851 .moved{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2851-moved 9s infinite}
.ov2851 .s1{animation:ov2851-s1 9s infinite}
.ov2851 .s2{animation:ov2851-s2 9s infinite}
.ov2851 .s3{animation:ov2851-s3 9s infinite}
@keyframes ov2851-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2851-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2851-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2851-moved{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2851 *{animation:none!important}.ov2851 .s2,.ov2851 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2851" role="img" aria-label="Each operation moves a suffix to the front, tracking whether each step lands on the target">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each operation moves a suffix to the front</div>
        <div className="s2">Only whether a step lands on the target matters, so count the two states</div>
        <div className="s3">A two-value recurrence gives the number of ways to reach it in k steps</div>
      </div>
      <div className="row"><span className="c">abcd</span><span>→ move "cd" to front →</span><span className="c moved">cdab</span></div>
      <div className="goal">Goal: the number of ways to reach the target in exactly k operations, modulo 1e9+7</div>
    </div>
  )
}
