const css = `
.ov2731{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2731 .goal{color:var(--text-dim);font-size:12px}
.ov2731 .stack{display:grid;justify-items:center}
.ov2731 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2731 .line{position:relative;width:260px;height:50px;border-bottom:1px solid var(--border)}
.ov2731 .r{position:absolute;top:14px;width:10px;height:10px;border-radius:50%;background:var(--primary)}
.ov2731 .a{left:10%;animation:ov2731-a 9s ease-in-out infinite}
.ov2731 .b{left:90%;animation:ov2731-b 9s ease-in-out infinite}
.ov2731 .s1{animation:ov2731-s1 9s infinite}
.ov2731 .s2{animation:ov2731-s2 9s infinite}
.ov2731 .s3{animation:ov2731-s3 9s infinite}
@keyframes ov2731-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2731-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2731-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2731-a{0%{left:10%}50%{left:50%}100%{left:10%}}
@keyframes ov2731-b{0%{left:90%}50%{left:50%}100%{left:90%}}
@media (prefers-reduced-motion: reduce){.ov2731 *{animation:none!important}.ov2731 .s2,.ov2731 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2731" role="img" aria-label="Two robots moving one step per second and bouncing apart on a collision">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each robot moves one step per second in its own direction</div>
        <div className="s2">Robots that meet swap direction and keep moving apart</div>
        <div className="s3">Add up the distances between all pairs after d seconds</div>
      </div>
      <div className="line"><span className="r a" /><span className="r b" /></div>
      <div className="goal">Goal: the sum of pairwise distances after d seconds</div>
    </div>
  )
}
