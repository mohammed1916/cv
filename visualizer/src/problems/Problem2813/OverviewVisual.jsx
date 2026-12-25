const css = `
.ov2813{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2813 .goal{color:var(--text-dim);font-size:12px}
.ov2813 .stack{display:grid;justify-items:center}
.ov2813 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2813 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2813 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2813 .dup{color:var(--text-dim);text-decoration:line-through;animation:ov2813-dup 9s infinite}
.ov2813 .swap{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2813-swap 9s infinite}
.ov2813 .s1{animation:ov2813-s1 9s infinite}
.ov2813 .s2{animation:ov2813-s2 9s infinite}
.ov2813 .s3{animation:ov2813-s3 9s infinite}
@keyframes ov2813-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2813-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2813-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2813-dup{0%,30%{opacity:1}40%,100%{opacity:.35}}
@keyframes ov2813-swap{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2813 *{animation:none!important}.ov2813 .s2,.ov2813 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2813" role="img" aria-label="Taking the most profitable items, then swapping duplicate categories for new ones while the distinct count rises">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take the k most profitable items first</div>
        <div className="s2">Swap a duplicate-category item for a new-category one while the distinct count rises</div>
        <div className="s3">Elegance = total profit + distinct count squared</div>
      </div>
      <div className="row"><span className="c">A·9</span><span className="c dup">A·7</span><span className="c swap">B·4</span></div>
      <div className="goal">Goal: the largest elegance over subsequences of length k</div>
    </div>
  )
}
