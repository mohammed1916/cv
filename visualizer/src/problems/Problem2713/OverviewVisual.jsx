const css = `
.ov2713{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2713 .goal{color:var(--text-dim);font-size:12px}
.ov2713 .stack{display:grid;justify-items:center}
.ov2713 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2713 .path{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2713 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2713 .step{color:var(--primary);border-color:var(--primary);animation:ov2713-step 9s infinite;opacity:.35}
.ov2713 .len{font-size:12px;color:var(--text-dim)}
.ov2713 .s1{animation:ov2713-s1 9s infinite}
.ov2713 .s2{animation:ov2713-s2 9s infinite}
.ov2713 .s3{animation:ov2713-s3 9s infinite}
@keyframes ov2713-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2713-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2713-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2713-step{0%,30%{opacity:.35}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2713 *{animation:none!important}.ov2713 .s2,.ov2713 .s3{display:none}.ov2713 .step{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2713" role="img" aria-label="Processing cells from smallest to largest, extending the best path in its row and column">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Visit cells in increasing value order</div>
        <div className="s2">A cell extends the best path from a smaller cell in its row or column</div>
        <div className="s3">Store the best length per row and column as you go</div>
      </div>
      <div className="path"><span className="c">3</span><span className="step">→ 5</span><span className="step">→ 8</span></div>
      <div className="len">path length grows as each larger cell is reached</div>
      <div className="goal">Goal: the longest strictly increasing path in the matrix</div>
    </div>
  )
}
