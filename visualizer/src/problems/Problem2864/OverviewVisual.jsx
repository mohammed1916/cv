const css = `
.ov2864{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2864 .goal{color:var(--text-dim);font-size:12px}
.ov2864 .stack{display:grid;justify-items:center}
.ov2864 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2864 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2864 .c{width:24px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2864 .one{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2864-one 9s infinite}
.ov2864 .s1{animation:ov2864-s1 9s infinite}
.ov2864 .s2{animation:ov2864-s2 9s infinite}
.ov2864 .s3{animation:ov2864-s3 9s infinite}
@keyframes ov2864-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2864-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2864-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2864-one{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2864 *{animation:none!important}.ov2864 .s2,.ov2864 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2864" role="img" aria-label="Putting all ones but one at the front, zeros next, and a single one last to keep the number odd">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Count the ones and zeros in the string</div>
        <div className="s2">Hold back one 1 for the last place, so the number stays odd</div>
        <div className="s3">Fill the front with the remaining 1s, then all the 0s</div>
      </div>
      <div className="row"><span className="c">1</span><span className="c">1</span><span className="c">0</span><span className="c one">1</span></div>
      <div className="goal">Goal: the largest odd binary number from the same bits</div>
    </div>
  )
}
