const css = `
.ov2717{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2717 .goal{color:var(--text-dim);font-size:12px}
.ov2717 .stack{display:grid;justify-items:center}
.ov2717 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2717 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2717 .n{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2717 .one{border-color:var(--primary);color:var(--primary);animation:ov2717-one 9s infinite}
.ov2717 .big{border-color:var(--primary);color:var(--primary);animation:ov2717-big 9s infinite}
.ov2717 .s1{animation:ov2717-s1 9s infinite}
.ov2717 .s2{animation:ov2717-s2 9s infinite}
.ov2717 .s3{animation:ov2717-s3 9s infinite}
@keyframes ov2717-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2717-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2717-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2717-one{0%,30%{transform:translateX(0)}50%,100%{transform:translateX(-96px)}}
@keyframes ov2717-big{0%,30%{transform:translateX(0)}50%,100%{transform:translateX(96px)}}
@media (prefers-reduced-motion: reduce){.ov2717 *{animation:none!important}.ov2717 .s2,.ov2717 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2717" role="img" aria-label="Moving 1 to the front and n to the back with adjacent swaps">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Permutation: 1 sits somewhere, n sits somewhere</div>
        <div className="s2">Each 1 moves left and each n moves right, one adjacent swap at a time</div>
        <div className="s3">If 1 sits after n, the two paths cross and one swap is shared</div>
      </div>
      <div className="row"><span className="n big">n</span><span className="n">3</span><span className="n">2</span><span className="n one">1</span></div>
      <div className="goal">Goal: the fewest adjacent swaps that make it start with 1 and end with n</div>
    </div>
  )
}
