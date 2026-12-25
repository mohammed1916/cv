const css = `
.ov2869{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2869 .goal{color:var(--text-dim);font-size:12px}
.ov2869 .stack{display:grid;justify-items:center}
.ov2869 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2869 .row{display:flex;gap:5px;font-size:13px;align-items:center}
.ov2869 .c{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2869 .take{border-color:var(--primary);color:var(--primary);animation:ov2869-take 9s infinite}
.ov2869 .miss{font-size:12px;color:var(--text-dim)}
.ov2869 .s1{animation:ov2869-s1 9s infinite}
.ov2869 .s2{animation:ov2869-s2 9s infinite}
.ov2869 .s3{animation:ov2869-s3 9s infinite}
@keyframes ov2869-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2869-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2869-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2869-take{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2869 *{animation:none!important}.ov2869 .s2,.ov2869 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2869" role="img" aria-label="Removing elements from the end until every value from 1 to k has been collected">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take the last element off the array each operation</div>
        <div className="s2">Keep it only if its value is in the range 1 to k and still missing</div>
        <div className="s3">Stop when all of 1..k have been collected</div>
      </div>
      <div className="row"><span className="c">3</span><span className="c">1</span><span className="c take">2</span></div>
      <div className="miss">removed from the end: 2 is collected</div>
      <div className="goal">Goal: the fewest removals that collect every value from 1 to k</div>
    </div>
  )
}
