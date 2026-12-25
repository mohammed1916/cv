const css = `
.ov2750{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2750 .goal{color:var(--text-dim);font-size:12px}
.ov2750 .stack{display:grid;justify-items:center}
.ov2750 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2750 .arr{display:flex;gap:4px;font-family:monospace;font-size:13px;align-items:center}
.ov2750 .c{width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2750 .one{border-color:var(--primary);color:var(--primary);font-weight:600}
.ov2750 .gap{width:44px;height:2px;background:var(--primary);opacity:0;animation:ov2750-gap 9s infinite}
.ov2750 .prod{color:var(--primary);font-weight:600;opacity:0;animation:ov2750-prod 9s infinite}
.ov2750 .s1{animation:ov2750-s1 9s infinite}
.ov2750 .s2{animation:ov2750-s2 9s infinite}
.ov2750 .s3{animation:ov2750-s3 9s infinite}
@keyframes ov2750-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2750-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2750-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2750-gap{0%,30%{opacity:0}40%,100%{opacity:1}}
@keyframes ov2750-prod{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2750 *{animation:none!important}.ov2750 .s2,.ov2750 .s3{display:none}.ov2750 .gap,.ov2750 .prod{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2750" role="img" aria-label="Counting splits where each piece has exactly one 1 by multiplying gaps between the 1s">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Mark the positions of the 1s; a good piece holds exactly one 1</div>
        <div className="s2">Each cut can fall in the gap between two neighbouring 1s</div>
        <div className="s3">Multiply the gap sizes (plus one) to count all splits</div>
      </div>
      <div className="arr"><span className="c one">1</span><span className="c">0</span><span className="c">0</span><span className="gap" /><span className="c one">1</span><span className="c">0</span><span className="c one">1</span></div>
      <div className="prod">3 × 2 = 6 splits</div>
      <div className="goal">Goal: the number of ways to split into good subarrays, modulo 1e9+7</div>
    </div>
  )
}
