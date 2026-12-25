const css = `
.ov2784{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2784 .goal{color:var(--text-dim);font-size:12px}
.ov2784 .stack{display:grid;justify-items:center}
.ov2784 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2784 .tally{display:grid;grid-template-columns:repeat(4,40px);gap:4px;font-size:12px;text-align:center}
.ov2784 .tally span{border:1px solid var(--border);border-radius:4px;background:var(--surface2);padding:3px 0}
.ov2784 .hit{border-color:var(--primary);color:var(--primary);animation:ov2784-hit 9s infinite}
.ov2784 .s1{animation:ov2784-s1 9s infinite}
.ov2784 .s2{animation:ov2784-s2 9s infinite}
.ov2784 .s3{animation:ov2784-s3 9s infinite}
@keyframes ov2784-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2784-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2784-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2784-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2784 *{animation:none!important}.ov2784 .s2,.ov2784 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2784" role="img" aria-label="Counting values in an array to check it has the shape of a base array">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The array must have length n + 1</div>
        <div className="s2">Tally each value: 1 to n-1 appear once, and n appears twice</div>
        <div className="s3">Any other tally means the array is not good</div>
      </div>
      <div className="tally"><span>1</span><span>2</span><span className="hit">3</span><span>3</span></div>
      <div className="goal">Goal: true only when the array matches the base shape exactly</div>
    </div>
  )
}
