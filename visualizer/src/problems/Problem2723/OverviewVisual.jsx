const css = `
.ov2723{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2723 .goal{color:var(--text-dim);font-size:12px}
.ov2723 .stack{display:grid;justify-items:center}
.ov2723 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2723 .row{display:flex;gap:8px;align-items:center;font-size:13px}
.ov2723 .p{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2723 .pa{animation:ov2723-pa 9s infinite}
.ov2723 .pb{animation:ov2723-pb 9s infinite}
.ov2723 .sum{color:var(--primary);font-weight:600;opacity:0;animation:ov2723-sum 9s infinite}
.ov2723 .s1{animation:ov2723-s1 9s infinite}
.ov2723 .s2{animation:ov2723-s2 9s infinite}
.ov2723 .s3{animation:ov2723-s3 9s infinite}
@keyframes ov2723-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2723-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2723-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2723-pa{0%,10%{opacity:.3}20%,100%{opacity:1}}
@keyframes ov2723-pb{0%,20%{opacity:.3}30%,100%{opacity:1}}
@keyframes ov2723-sum{0%,55%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2723 *{animation:none!important}.ov2723 .s2,.ov2723 .s3{display:none}.ov2723 .sum{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2723" role="img" aria-label="Waiting for two promises and adding their values once both have resolved">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Two promises start, each carrying a value</div>
        <div className="s2">Nothing is read until both have settled</div>
        <div className="s3">Their values are added and that sum resolves the result</div>
      </div>
      <div className="row"><span className="p pa">promise A → 2</span><span>+</span><span className="p pb">promise B → 5</span><span>=</span><span className="sum">7</span></div>
      <div className="goal">Goal: a promise resolving to the sum of both values</div>
    </div>
  )
}
