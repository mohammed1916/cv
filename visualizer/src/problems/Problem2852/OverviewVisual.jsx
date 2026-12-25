const css = `
.ov2852{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2852 .goal{color:var(--text-dim);font-size:12px}
.ov2852 .stack{display:grid;justify-items:center}
.ov2852 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2852 .grid{display:grid;grid-template-columns:repeat(3,28px);gap:2px}
.ov2852 .g{height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;background:var(--surface2);font-size:11px}
.ov2852 .reg{background:var(--primary-glow);border-color:var(--primary);animation:ov2852-reg 9s infinite}
.ov2852 .s1{animation:ov2852-s1 9s infinite}
.ov2852 .s2{animation:ov2852-s2 9s infinite}
.ov2852 .s3{animation:ov2852-s3 9s infinite}
@keyframes ov2852-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2852-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2852-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2852-reg{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2852 *{animation:none!important}.ov2852 .s2,.ov2852 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2852" role="img" aria-label="Labelling each connected region and summing region sizes times the value outside them">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Label each connected region of open cells once</div>
        <div className="s2">Every cell in a region shares the total of the cells outside it</div>
        <div className="s3">Sum region size times the outside total</div>
      </div>
      <div className="grid">{[1,1,0, 0,1,0, 1,0,1].map((v, i) => <span key={i} className={`g ${v ? 'reg' : ''}`}>{v}</span>)}</div>
      <div className="goal">Goal: the sum of remoteness over all cells</div>
    </div>
  )
}
