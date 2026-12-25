const css = `
.ov2809{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2809 .goal{color:var(--text-dim);font-size:12px}
.ov2809 .stack{display:grid;justify-items:center}
.ov2809 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2809 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2809 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2809 .zero{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2809-zero 9s infinite}
.ov2809 .s1{animation:ov2809-s1 9s infinite}
.ov2809 .s2{animation:ov2809-s2 9s infinite}
.ov2809 .s3{animation:ov2809-s3 9s infinite}
@keyframes ov2809-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2809-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2809-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2809-zero{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2809 *{animation:none!important}.ov2809 .s2,.ov2809 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2809" role="img" aria-label="Zeroing the largest growers last, using the best reduction for each number of zeroing operations">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each second every value grows and one chosen element can be zeroed</div>
        <div className="s2">Zero the biggest growers last, so their growth stops as late as possible</div>
        <div className="s3">A table of the best reduction for each count of zeroings gives the time</div>
      </div>
      <div className="row"><span className="c zero">growth 5</span><span className="c">growth 3</span><span className="c">growth 1</span></div>
      <div className="goal">Goal: the minimum seconds so the array sum is at most x, or -1</div>
    </div>
  )
}
