const css = `
.ov2715{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2715 .goal{color:var(--text-dim);font-size:12px}
.ov2715 .stack{display:grid;justify-items:center}
.ov2715 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2715 .tl{position:relative;width:260px;height:44px;border-bottom:1px solid var(--border)}
.ov2715 .call{position:absolute;top:8px;width:10px;height:10px;border-radius:50%;background:var(--primary)}
.ov2715 .c1{left:10%;animation:ov2715-fire 9s infinite}
.ov2715 .x{position:absolute;top:0;left:55%;font-size:16px;color:var(--text-dim);opacity:0;animation:ov2715-x 9s infinite}
.ov2715 .lbl{font-size:12px;color:var(--text-dim)}
.ov2715 .s1{animation:ov2715-s1 9s infinite}
.ov2715 .s2{animation:ov2715-s2 9s infinite}
.ov2715 .s3{animation:ov2715-s3 9s infinite}
@keyframes ov2715-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2715-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2715-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2715-fire{0%,40%{left:10%}50%,100%{left:10%}}
@keyframes ov2715-x{0%,30%{opacity:0}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2715 *{animation:none!important}.ov2715 .s2,.ov2715 .s3{display:none}.ov2715 .x{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2715" role="img" aria-label="A scheduled callback that is cancelled before its time">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Schedule fn with a delay and get back a cancel function</div>
        <div className="s2">If cancel runs before the delay ends, the timer is cleared</div>
        <div className="s3">Otherwise fn fires when its delay is reached</div>
      </div>
      <div className="tl"><span className="call c1" /><span className="x">×</span></div>
      <div className="lbl">time →   cancel() at 0.4 s, delay 1 s: fn never runs</div>
      <div className="goal">Goal: the callback runs only if it was not cancelled in time</div>
    </div>
  )
}
