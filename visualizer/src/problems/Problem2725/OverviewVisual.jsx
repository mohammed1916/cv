const css = `
.ov2725{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2725 .goal{color:var(--text-dim);font-size:12px}
.ov2725 .stack{display:grid;justify-items:center}
.ov2725 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2725 .tl{position:relative;width:260px;height:44px;border-bottom:1px solid var(--border)}
.ov2725 .tick{position:absolute;bottom:0;width:10px;height:10px;border-radius:50%;background:var(--primary);opacity:0}
.ov2725 .t1{left:0;animation:ov2725-t 9s infinite}
.ov2725 .t2{left:25%;animation:ov2725-t2 9s infinite}
.ov2725 .t3{left:50%;animation:ov2725-t3 9s infinite}
.ov2725 .cut{position:absolute;top:0;bottom:0;left:70%;width:2px;background:var(--text-dim)}
.ov2725 .s1{animation:ov2725-s1 9s infinite}
.ov2725 .s2{animation:ov2725-s2 9s infinite}
.ov2725 .s3{animation:ov2725-s3 9s infinite}
@keyframes ov2725-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2725-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2725-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2725-t{0%{opacity:1}100%{opacity:1}}
@keyframes ov2725-t2{0%,30%{opacity:0}35%,100%{opacity:1}}
@keyframes ov2725-t3{0%,55%{opacity:0}60%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2725 *{animation:none!important}.ov2725 .s2,.ov2725 .s3{display:none}.ov2725 .tick{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2725" role="img" aria-label="Calling a function now and on a repeating interval until a cancel time">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Call the function immediately</div>
        <div className="s2">Then call it once per period</div>
        <div className="s3">Stop scheduling once the cancel time is reached</div>
      </div>
      <div className="tl"><span className="tick t1" /><span className="tick t2" /><span className="tick t3" /><span className="cut" /></div>
      <div className="goal">Goal: each call at its scheduled time, none after cancel</div>
    </div>
  )
}
