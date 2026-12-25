const css = `
.ov2815{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2815 .goal{color:var(--text-dim);font-size:12px}
.ov2815 .stack{display:grid;justify-items:center}
.ov2815 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2815 .row{display:flex;gap:6px;align-items:center;font-size:12px;font-family:monospace}
.ov2815 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2815 .pair{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2815-pair 9s infinite}
.ov2815 .s1{animation:ov2815-s1 9s infinite}
.ov2815 .s2{animation:ov2815-s2 9s infinite}
.ov2815 .s3{animation:ov2815-s3 9s infinite}
@keyframes ov2815-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2815-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2815-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2815-pair{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2815 *{animation:none!important}.ov2815 .s2,.ov2815 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2815" role="img" aria-label="Pairing each number with an earlier number that shares its largest digit">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Group numbers by their largest digit</div>
        <div className="s2">Keep the largest earlier number for each digit</div>
        <div className="s3">A new number pairs with the stored one to form a sum</div>
      </div>
      <div className="row"><span className="c">51</span><span className="c pair">71 (max digit 7)</span><span>→ sum 122</span></div>
      <div className="goal">Goal: the largest pair sum, or -1 if no pair shares a largest digit</div>
    </div>
  )
}
