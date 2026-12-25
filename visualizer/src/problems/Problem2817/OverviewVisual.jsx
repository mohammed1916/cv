const css = `
.ov2817{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2817 .goal{color:var(--text-dim);font-size:12px}
.ov2817 .stack{display:grid;justify-items:center}
.ov2817 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2817 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2817 .c{width:30px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2817 .far{opacity:.35}
.ov2817 .near{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2817-near 9s infinite}
.ov2817 .s1{animation:ov2817-s1 9s infinite}
.ov2817 .s2{animation:ov2817-s2 9s infinite}
.ov2817 .s3{animation:ov2817-s3 9s infinite}
@keyframes ov2817-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2817-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2817-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2817-near{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2817 *{animation:none!important}.ov2817 .s2,.ov2817 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2817" role="img" aria-label="Sweeping right with a sorted set of values at least x positions behind, checking the nearest neighbours">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sweep right; values at least x positions behind join a sorted set</div>
        <div className="s2">For each new value, check the nearest neighbours in the set</div>
        <div className="s3">Keep the smallest absolute difference found</div>
      </div>
      <div className="row"><span className="c far">a</span><span className="c far">b</span><span className="c near">c</span><span>|…| small</span></div>
      <div className="goal">Goal: the minimum |a[i] − a[j]| with |i − j| ≥ x</div>
    </div>
  )
}
