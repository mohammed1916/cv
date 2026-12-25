const css = `
.ov2833{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2833 .goal{color:var(--text-dim);font-size:12px}
.ov2833 .stack{display:grid;justify-items:center}
.ov2833 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2833 .moves{display:flex;gap:4px;font-family:monospace;font-size:14px}
.ov2833 .m{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2833 .free{border-color:var(--primary);color:var(--primary);animation:ov2833-free 9s infinite}
.ov2833 .pos{font-size:13px;color:var(--primary);font-weight:600;opacity:0;animation:ov2833-pos 9s infinite}
.ov2833 .s1{animation:ov2833-s1 9s infinite}
.ov2833 .s2{animation:ov2833-s2 9s infinite}
.ov2833 .s3{animation:ov2833-s3 9s infinite}
@keyframes ov2833-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2833-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2833-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2833-free{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2833-pos{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2833 *{animation:none!important}.ov2833 .s2,.ov2833 .s3{display:none}.ov2833 .pos{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2833" role="img" aria-label="Tracking a position while moving left, right, or on blank moves">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start at the origin and read each move in turn</div>
        <div className="s2">L and R move one step; a blank can count as either</div>
        <div className="s3">Choose the blanks to go as far from zero as possible</div>
      </div>
      <div className="moves"><span className="m">L</span><span className="m">_</span><span className="m free">_</span><span className="m">R</span></div>
      <div className="pos">furthest position: 3</div>
      <div className="goal">Goal: the largest distance from the origin reachable</div>
    </div>
  )
}
