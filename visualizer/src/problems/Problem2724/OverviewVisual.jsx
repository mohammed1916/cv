const css = `
.ov2724{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2724 .goal{color:var(--text-dim);font-size:12px}
.ov2724 .stack{display:grid;justify-items:center}
.ov2724 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2724 .list{display:flex;gap:6px;font-size:12px;align-items:center}
.ov2724 .o{padding:4px 7px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2724 .moved{border-color:var(--primary);color:var(--primary);animation:ov2724-mv 9s infinite}
.ov2724 .s1{animation:ov2724-s1 9s infinite}
.ov2724 .s2{animation:ov2724-s2 9s infinite}
.ov2724 .s3{animation:ov2724-s3 9s infinite}
@keyframes ov2724-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2724-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2724-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2724-mv{0%,30%{transform:translateX(0)}50%,100%{transform:translateX(-40px)}}
@media (prefers-reduced-motion: reduce){.ov2724 *{animation:none!important}.ov2724 .s2,.ov2724 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2724" role="img" aria-label="Stable sort of objects by a numeric key with equal keys keeping their order">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Objects arrive in some order, each with a numeric key</div>
        <div className="s2">Insert each object into the sorted run by its key</div>
        <div className="s3">Equal keys are placed after existing ones, so their order holds</div>
      </div>
      <div className="list"><span className="o">{'{k:3}'}</span><span className="o moved">{'{k:1}'}</span><span className="o">{'{k:3,b}'}</span></div>
      <div className="goal">Goal: the same objects sorted by key, ties in original order</div>
    </div>
  )
}
