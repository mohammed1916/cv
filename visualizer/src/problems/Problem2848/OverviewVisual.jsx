const css = `
.ov2848{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2848 .goal{color:var(--text-dim);font-size:12px}
.ov2848 .stack{display:grid;justify-items:center}
.ov2848 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2848 .line{display:flex;gap:2px;font-size:11px;font-family:monospace}
.ov2848 .cell{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:2px;background:var(--surface2)}
.ov2848 .hit{background:var(--primary-glow);border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2848-hit 9s infinite}
.ov2848 .s1{animation:ov2848-s1 9s infinite}
.ov2848 .s2{animation:ov2848-s2 9s infinite}
.ov2848 .s3{animation:ov2848-s3 9s infinite}
@keyframes ov2848-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2848-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2848-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2848-hit{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2848 *{animation:none!important}.ov2848 .s2,.ov2848 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2848" role="img" aria-label="Marking each car's interval on a number line with a difference array and counting covered points">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each car covers an interval of points</div>
        <div className="s2">Add +1 at the start and −1 just after the end</div>
        <div className="s3">Sweep the points; a positive running total means the point is covered</div>
      </div>
      <div className="line">{[0,1,2,3,4,5,6].map(i => <span key={i} className={`cell ${i >= 2 && i <= 4 ? 'hit' : ''}`}>{i}</span>)}</div>
      <div className="goal">Goal: how many integer points are covered by at least one car</div>
    </div>
  )
}
