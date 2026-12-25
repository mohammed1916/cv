const css = `
.ov2699{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2699 .goal{color:var(--text-dim);font-size:12px}
.ov2699 .stack{display:grid;justify-items:center}
.ov2699 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2699 .path{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2699 .e{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2699 .unk{border-style:dashed;color:var(--text-dim);animation:ov2699-open 9s infinite}
.ov2699 .dist{color:var(--primary);font-weight:600;animation:ov2699-dist 9s infinite}
.ov2699 .s1{animation:ov2699-s1 9s infinite}
.ov2699 .s2{animation:ov2699-s2 9s infinite}
.ov2699 .s3{animation:ov2699-s3 9s infinite}
@keyframes ov2699-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2699-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2699-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2699-open{0%,30%{color:var(--text-dim)}40%,100%{color:var(--primary)}}
@keyframes ov2699-dist{0%,60%{opacity:.3}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2699 *{animation:none!important}.ov2699 .s2,.ov2699 .s3{display:none}.ov2699 .dist{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2699" role="img" aria-label="Adjusting unknown edge weights until the shortest path hits the target">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Set every unknown edge to a large weight</div>
        <div className="s2">Lower one unknown edge at a time and recompute the shortest distance</div>
        <div className="s3">Stop when the distance equals the target exactly</div>
      </div>
      <div className="path"><span className="e">s</span><span>—5—</span><span className="e">a</span><span className="e unk">unknown</span><span className="e">t</span></div>
      <div className="dist">shortest s→t = target</div>
      <div className="goal">Goal: unknown weights chosen so the shortest path equals the target</div>
    </div>
  )
}
