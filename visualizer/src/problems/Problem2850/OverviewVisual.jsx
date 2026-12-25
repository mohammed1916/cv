const css = `
.ov2850{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2850 .goal{color:var(--text-dim);font-size:12px}
.ov2850 .stack{display:grid;justify-items:center}
.ov2850 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2850 .grid{display:grid;grid-template-columns:repeat(3,36px);gap:4px;font-size:13px;text-align:center}
.ov2850 .g{height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2850 .mv{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2850-mv 9s infinite}
.ov2850 .s1{animation:ov2850-s1 9s infinite}
.ov2850 .s2{animation:ov2850-s2 9s infinite}
.ov2850 .s3{animation:ov2850-s3 9s infinite}
@keyframes ov2850-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2850-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2850-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2850-mv{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2850 *{animation:none!important}.ov2850 .s2,.ov2850 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2850" role="img" aria-label="Matching surplus stones to empty cells by the least total walking distance">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Cells with two or more stones have surplus; empty cells need one</div>
        <div className="s2">Pair each surplus stone with an empty cell and add the walking distance</div>
        <div className="s3">Backtrack over the pairings, dropping any branch already worse than the best</div>
      </div>
      <div className="grid"><span className="g">2</span><span className="g">0</span><span className="g mv">0</span><span className="g">1</span><span className="g">0</span><span className="g">1</span><span className="g mv">1</span><span className="g">0</span><span className="g">0</span></div>
      <div className="goal">Goal: the fewest moves so every cell holds exactly one stone</div>
    </div>
  )
}
