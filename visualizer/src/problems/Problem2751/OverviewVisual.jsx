const css = `
.ov2751{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2751 .goal{color:var(--text-dim);font-size:12px}
.ov2751 .stack{display:grid;justify-items:center}
.ov2751 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2751 .line{display:flex;gap:10px;align-items:center;font-size:12px}
.ov2751 .r{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2751 .left{animation:ov2751-left 9s ease-in infinite}
.ov2751 .right{animation:ov2751-right 9s ease-in infinite}
.ov2751 .gone{opacity:.25;text-decoration:line-through}
.ov2751 .s1{animation:ov2751-s1 9s infinite}
.ov2751 .s2{animation:ov2751-s2 9s infinite}
.ov2751 .s3{animation:ov2751-s3 9s infinite}
@keyframes ov2751-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2751-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2751-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2751-left{0%,30%{transform:translateX(0)}60%,100%{transform:translateX(30px)}}
@keyframes ov2751-right{0%,30%{transform:translateX(0)}60%,100%{transform:translateX(-30px)}}
@media (prefers-reduced-motion: reduce){.ov2751 *{animation:none!important}.ov2751 .s2,.ov2751 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2751" role="img" aria-label="Robots sorted by position, with a stack deciding which of two colliding robots survives">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort the robots by starting position</div>
        <div className="s2">A left-moving robot meets right-moving robots on a stack; the stronger one survives</div>
        <div className="s3">Survivors keep their original order in the answer</div>
      </div>
      <div className="line"><span className="r right">→ 3</span><span className="r left">← 5</span><span className="r gone">→ 2</span></div>
      <div className="goal">Goal: the health of the robots that survive, in input order</div>
    </div>
  )
}
