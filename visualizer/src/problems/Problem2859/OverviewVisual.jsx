const css = `
.ov2859{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2859 .goal{color:var(--text-dim);font-size:12px}
.ov2859 .stack{display:grid;justify-items:center}
.ov2859 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2859 .row{display:flex;gap:6px;align-items:center;font-size:12px;font-family:monospace}
.ov2859 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2859 .hit{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2859-hit 9s infinite}
.ov2859 .s1{animation:ov2859-s1 9s infinite}
.ov2859 .s2{animation:ov2859-s2 9s infinite}
.ov2859 .s3{animation:ov2859-s3 9s infinite}
@keyframes ov2859-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2859-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2859-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2859-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2859 *{animation:none!important}.ov2859 .s2,.ov2859 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2859" role="img" aria-label="Counting set bits of each index and adding the values whose count equals k">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Write each index in binary and count its set bits</div>
        <div className="s2">Indices whose count equals k contribute their value</div>
        <div className="s3">Add those values and return the sum</div>
      </div>
      <div className="row"><span className="c">index 3 = 11₂ → 2 bits</span><span className="c hit">add value</span></div>
      <div className="goal">Goal: the sum of values at indices with exactly k set bits</div>
    </div>
  )
}
