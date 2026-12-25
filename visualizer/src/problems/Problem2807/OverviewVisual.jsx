const css = `
.ov2807{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2807 .goal{color:var(--text-dim);font-size:12px}
.ov2807 .stack{display:grid;justify-items:center}
.ov2807 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2807 .row{display:flex;gap:4px;align-items:center;font-size:13px}
.ov2807 .n{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2807 .gcd{color:var(--primary);font-weight:600;opacity:0;animation:ov2807-gcd 9s infinite}
.ov2807 .s1{animation:ov2807-s1 9s infinite}
.ov2807 .s2{animation:ov2807-s2 9s infinite}
.ov2807 .s3{animation:ov2807-s3 9s infinite}
@keyframes ov2807-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2807-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2807-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2807-gcd{0%,50%{opacity:0}60%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2807 *{animation:none!important}.ov2807 .s2,.ov2807 .s3{display:none}.ov2807 .gcd{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2807" role="img" aria-label="Inserting the gcd of each neighbouring pair of list nodes between them">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk each pair of neighbouring nodes once</div>
        <div className="s2">Splice a new node holding their gcd between them</div>
        <div className="s3">Move on to the next pair, which includes the new node</div>
      </div>
      <div className="row"><span className="n">18</span><span className="gcd">→ 6 →</span><span className="n">12</span></div>
      <div className="goal">Goal: the list with gcd values inserted between all neighbours</div>
    </div>
  )
}
