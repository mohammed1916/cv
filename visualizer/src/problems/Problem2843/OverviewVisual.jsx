const css = `
.ov2843{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2843 .goal{color:var(--text-dim);font-size:12px}
.ov2843 .stack{display:grid;justify-items:center}
.ov2843 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2843 .row{display:flex;gap:8px;align-items:center;font-size:14px}
.ov2843 .num{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2843 .half{color:var(--primary);font-weight:600;animation:ov2843-half 9s infinite}
.ov2843 .s1{animation:ov2843-s1 9s infinite}
.ov2843 .s2{animation:ov2843-s2 9s infinite}
.ov2843 .s3{animation:ov2843-s3 9s infinite}
@keyframes ov2843-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2843-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2843-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2843-half{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2843 *{animation:none!important}.ov2843 .s2,.ov2843 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2843" role="img" aria-label="Splitting a number's digits into two halves and comparing their sums">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Only numbers with an even digit count can be symmetric</div>
        <div className="s2">Add the digits in the left half and the right half</div>
        <div className="s3">Count the number when the two sums match</div>
      </div>
      <div className="row"><span className="num">1 2</span><span className="half">| 1 + 2 = 3 | 2 + 1</span></div>
      <div className="goal">Goal: how many numbers in the range have equal half-sums</div>
    </div>
  )
}
