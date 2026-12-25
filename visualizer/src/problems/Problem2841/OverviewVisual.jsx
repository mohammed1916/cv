const css = `
.ov2841{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2841 .goal{color:var(--text-dim);font-size:12px}
.ov2841 .stack{display:grid;justify-items:center}
.ov2841 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2841 .row{display:flex;gap:4px;align-items:center;font-size:13px;font-family:monospace}
.ov2841 .c{width:24px;padding:3px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2841 .win{position:absolute;top:0;height:30px;border:2px solid var(--primary);border-radius:4px;animation:ov2841-win 9s ease-in-out infinite}
.ov2841 .box{position:relative;height:30px;width:200px}
.ov2841 .s1{animation:ov2841-s1 9s infinite}
.ov2841 .s2{animation:ov2841-s2 9s infinite}
.ov2841 .s3{animation:ov2841-s3 9s infinite}
@keyframes ov2841-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2841-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2841-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2841-win{0%,100%{left:0;width:96px}50%{left:96px;width:96px}}
@media (prefers-reduced-motion: reduce){.ov2841 *{animation:none!important}.ov2841 .s2,.ov2841 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2841" role="img" aria-label="Sliding a length-k window and tracking its value tallies and distinct count">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Slide a window of length k across the array</div>
        <div className="s2">Track each value's count inside the window and the distinct count</div>
        <div className="s3">If the window has at least m distinct values, keep its sum</div>
      </div>
      <div className="box"><div className="row"><span className="c">2</span><span className="c">7</span><span className="c">2</span><span className="c">9</span><span className="c">4</span></div><span className="win" /></div>
      <div className="goal">Goal: the largest sum of a window with at least m distinct values</div>
    </div>
  )
}
