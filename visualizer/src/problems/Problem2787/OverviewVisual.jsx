const css = `
.ov2787{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2787 .goal{color:var(--text-dim);font-size:12px}
.ov2787 .stack{display:grid;justify-items:center}
.ov2787 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2787 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2787 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2787 .take{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2787-take 9s infinite}
.ov2787 .s1{animation:ov2787-s1 9s infinite}
.ov2787 .s2{animation:ov2787-s2 9s infinite}
.ov2787 .s3{animation:ov2787-s3 9s infinite}
@keyframes ov2787-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2787-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2787-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2787-take{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2787 *{animation:none!important}.ov2787 .s2,.ov2787 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2787" role="img" aria-label="Filling a target sum with powers of a base, counting the ways with a 0/1 table">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">List each base value whose power is at most n</div>
        <div className="s2">Each base is used once or not at all, like a 0/1 knapsack</div>
        <div className="s3">Count the ways to reach n exactly</div>
      </div>
      <div className="row"><span className="c take">1³</span><span className="c">2³</span><span className="c take">2⁰</span><span>sum = 10 (one way)</span></div>
      <div className="goal">Goal: the number of ways to write n as a sum of distinct powers of x</div>
    </div>
  )
}
