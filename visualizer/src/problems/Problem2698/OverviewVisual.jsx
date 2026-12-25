const css = `
.ov2698{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2698 .goal{color:var(--text-dim);font-size:12px}
.ov2698 .stack{display:grid;justify-items:center}
.ov2698 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2698 .row{display:flex;gap:8px;align-items:center;font-size:13px}
.ov2698 .sq{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2698 .cut{display:flex;gap:4px;font-family:monospace}
.ov2698 .cut span{padding:2px 5px;border-radius:4px;border:1px solid var(--border)}
.ov2698 .cut .k{border-color:var(--primary);animation:ov2698-cut 9s infinite}
.ov2698 .ok{color:var(--primary);font-weight:600;opacity:0;animation:ov2698-ok 9s infinite}
.ov2698 .s1{animation:ov2698-s1 9s infinite}
.ov2698 .s2{animation:ov2698-s2 9s infinite}
.ov2698 .s3{animation:ov2698-s3 9s infinite}
@keyframes ov2698-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2698-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2698-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2698-cut{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2698-ok{0%,60%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2698 *{animation:none!important}.ov2698 .s2,.ov2698 .s3{display:none}.ov2698 .ok{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2698" role="img" aria-label="Checking whether a square's digits can be split to sum to its root">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take i, square it, and read the square's digits</div>
        <div className="s2">Try cutting the digits into consecutive pieces</div>
        <div className="s3">If some cut's pieces sum to i, then i*i counts toward the total</div>
      </div>
      <div className="row"><span className="sq">i = 10</span><span>→</span><span className="sq">100</span><span>→</span>
        <span className="cut"><span className="k">10</span><span>0</span></span><span className="ok">10 + 0 = 10 ✓</span></div>
      <div className="goal">Goal: sum i*i over every i up to n whose square splits to i</div>
    </div>
  )
}
