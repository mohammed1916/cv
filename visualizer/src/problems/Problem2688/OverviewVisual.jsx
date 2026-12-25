const css = `
.ov2688{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2688 .goal{color:var(--text-dim);font-size:12px}
.ov2688 .stack{display:grid;justify-items:center}
.ov2688 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2688 .pair{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2688 .p{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2688 .arc{width:150px;height:26px}
.ov2688 .arc path{stroke:var(--primary);fill:none;stroke-width:2;stroke-dasharray:160;stroke-dashoffset:160;animation:ov2688-draw 9s infinite}
.ov2688 .ok{color:var(--primary);font-weight:600;opacity:0;animation:ov2688-ok 9s infinite}
.ov2688 .s1{animation:ov2688-s1 9s infinite}
.ov2688 .s2{animation:ov2688-s2 9s infinite}
.ov2688 .s3{animation:ov2688-s3 9s infinite}
@keyframes ov2688-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2688-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2688-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2688-draw{0%,30%{stroke-dashoffset:160}55%,100%{stroke-dashoffset:0}}
@keyframes ov2688-ok{0%,55%{opacity:0}60%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2688 *{animation:none!important}.ov2688 .s2,.ov2688 .s3{display:none}.ov2688 .arc path{stroke-dashoffset:0}.ov2688 .ok{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2688" role="img" aria-label="Pairing a user's purchases to find repeats within seven days">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take one user's purchase dates from the table</div>
        <div className="s2">Pair each purchase with a later one from the same user</div>
        <div className="s3">Keep the user when the gap is 7 days or less</div>
      </div>
      <div className="pair"><span className="p">user 4 · Jan 2</span><svg className="arc" viewBox="0 0 150 26"><path d="M4 24 Q75 -6 146 24" /></svg><span className="p">Jan 6</span><span className="ok">gap 4 ✓</span></div>
      <div className="goal">Goal: the list of users with a repeat inside seven days</div>
    </div>
  )
}
