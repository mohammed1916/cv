const css = `
.ov2805{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2805 .goal{color:var(--text-dim);font-size:12px}
.ov2805 .stack{display:grid;justify-items:center}
.ov2805 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2805 .tl{position:relative;width:260px;height:40px;border-bottom:1px solid var(--border)}
.ov2805 .tick{position:absolute;bottom:0;width:10px;height:10px;border-radius:50%;background:var(--primary);opacity:0;transform:translateX(-50%)}
.ov2805 .t1{left:0%;animation:ov2805-t 9s infinite}
.ov2805 .t2{left:33%;animation:ov2805-t2 9s infinite}
.ov2805 .t3{left:66%;animation:ov2805-t3 9s infinite}
.ov2805 .s1{animation:ov2805-s1 9s infinite}
.ov2805 .s2{animation:ov2805-s2 9s infinite}
.ov2805 .s3{animation:ov2805-s3 9s infinite}
@keyframes ov2805-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2805-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2805-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2805-t{0%,5%{opacity:0}10%,100%{opacity:1}}
@keyframes ov2805-t2{0%,30%{opacity:0}35%,100%{opacity:1}}
@keyframes ov2805-t3{0%,60%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2805 *{animation:none!important}.ov2805 .s2,.ov2805 .s3{display:none}.ov2805 .tick{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2805" role="img" aria-label="Running a callback repeatedly at a fixed delay on a simulated clock until it is cleared">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Run the callback at time 0</div>
        <div className="s2">Then again after each delay on the simulated clock</div>
        <div className="s3">Clearing the interval stops every later run</div>
      </div>
      <div className="tl"><span className="tick t1" /><span className="tick t2" /><span className="tick t3" /></div>
      <div className="goal">Goal: the calls at the expected times, and none after clear</div>
    </div>
  )
}
