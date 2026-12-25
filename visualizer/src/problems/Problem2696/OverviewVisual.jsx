const css = `
.ov2696{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2696 .goal{color:var(--text-dim);font-size:12px}
.ov2696 .stack{display:grid;justify-items:center}
.ov2696 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2696 .strip{display:flex;gap:4px;font-family:monospace;font-size:14px}
.ov2696 .ch{width:24px;height:24px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2696 .push{animation:ov2696-push 9s infinite}
.ov2696 .pop{color:var(--primary);animation:ov2696-pop 9s infinite}
.ov2696 .s1{animation:ov2696-s1 9s infinite}
.ov2696 .s2{animation:ov2696-s2 9s infinite}
.ov2696 .s3{animation:ov2696-s3 9s infinite}
@keyframes ov2696-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2696-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2696-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2696-push{0%,30%{opacity:.3}40%,100%{opacity:1}}
@keyframes ov2696-pop{0%,62%{opacity:1}70%,100%{opacity:.25}}
@media (prefers-reduced-motion: reduce){.ov2696 *{animation:none!important}.ov2696 .s2,.ov2696 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2696" role="img" aria-label="Stack reduction removing AB and CD pairs">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Push each letter onto a stack</div>
        <div className="s2">When the top two letters form AB or CD, pop both</div>
        <div className="s3">Whatever is left on the stack is the shortest length</div>
      </div>
      <div className="strip">
        <span className="ch">C</span><span className="ch">A</span><span className="ch">B</span><span className="ch push">D</span>
        <span className="ch pop">·</span>
      </div>
      <div className="goal">Goal: the length left after removing every AB or CD</div>
    </div>
  )
}
