const css = `
.ov2721{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2721 .goal{color:var(--text-dim);font-size:12px}
.ov2721 .stack{display:grid;justify-items:center}
.ov2721 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2721 .slots{display:flex;gap:6px;font-size:12px}
.ov2721 .slot{width:62px;padding:4px 0;text-align:center;border:1px dashed var(--border);border-radius:5px;background:var(--surface2)}
.ov2721 .fill{border-style:solid;border-color:var(--primary);color:var(--primary);animation:ov2721-fill 9s infinite}
.ov2721 .f2{animation-delay:-2s}
.ov2721 .s1{animation:ov2721-s1 9s infinite}
.ov2721 .s2{animation:ov2721-s2 9s infinite}
.ov2721 .s3{animation:ov2721-s3 9s infinite}
@keyframes ov2721-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2721-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2721-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2721-fill{0%,20%{opacity:.3}35%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2721 *{animation:none!important}.ov2721 .s2,.ov2721 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2721" role="img" aria-label="Running async functions together and filling each result slot by its input index">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start every async function at once</div>
        <div className="s2">Each result goes into the slot of its original position, not the finishing order</div>
        <div className="s3">A rejection settles the whole batch with that error</div>
      </div>
      <div className="slots"><span className="slot fill">[0] 3</span><span className="slot">[1] …</span><span className="slot fill f2">[2] 9</span></div>
      <div className="goal">Goal: one array of results in input order, or the first error</div>
    </div>
  )
}
