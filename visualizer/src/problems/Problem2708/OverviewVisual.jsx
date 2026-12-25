const css = `
.ov2708{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2708 .goal{color:var(--text-dim);font-size:12px}
.ov2708 .stack{display:grid;justify-items:center}
.ov2708 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2708 .nums{display:flex;gap:6px;font-size:12px}
.ov2708 .n{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2708 .neg{color:var(--text-dim)}
.ov2708 .pos{border-color:var(--primary);color:var(--primary);animation:ov2708-pos 9s infinite}
.ov2708 .pair{border-color:var(--primary);animation:ov2708-pair 9s infinite}
.ov2708 .s1{animation:ov2708-s1 9s infinite}
.ov2708 .s2{animation:ov2708-s2 9s infinite}
.ov2708 .s3{animation:ov2708-s3 9s infinite}
@keyframes ov2708-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2708-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2708-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2708-pos{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2708-pair{0%,60%{opacity:.4}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2708 *{animation:none!important}.ov2708 .s2,.ov2708 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2708" role="img" aria-label="Choosing numbers to maximise the product of a group's values">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Every positive value joins the group</div>
        <div className="s2">Negatives are paired from largest magnitude down</div>
        <div className="s3">Multiply the chosen values for the strength</div>
      </div>
      <div className="nums"><span className="n pos">3</span><span className="n pos">2</span><span className="n neg pair">-5</span><span className="n neg pair">-4</span><span className="n neg">-1</span></div>
      <div className="goal">Goal: the largest product from a non-empty group</div>
    </div>
  )
}
