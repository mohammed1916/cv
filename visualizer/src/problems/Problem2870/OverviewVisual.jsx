const css = `
.ov2870{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2870 .goal{color:var(--text-dim);font-size:12px}
.ov2870 .stack{display:grid;justify-items:center}
.ov2870 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2870 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2870 .grp{display:flex;gap:3px;padding:4px 6px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2870 .ok{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2870-ok 9s infinite}
.ov2870 .s1{animation:ov2870-s1 9s infinite}
.ov2870 .s2{animation:ov2870-s2 9s infinite}
.ov2870 .s3{animation:ov2870-s3 9s infinite}
@keyframes ov2870-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2870-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2870-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2870-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2870 *{animation:none!important}.ov2870 .s2,.ov2870 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2870" role="img" aria-label="Removing values in groups of two or three, and counting ceil of count over three per value">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Count how many times each value appears</div>
        <div className="s2">Remove them in groups of 3 where possible, finishing with 2s</div>
        <div className="s3">A value appearing once cannot be removed, so the answer is -1</div>
      </div>
      <div className="row"><span className="grp"><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span></span><span className="ok">5 → 3 + 2 = 2 ops</span></div>
      <div className="goal">Goal: the fewest operations to empty the array, or -1</div>
    </div>
  )
}
