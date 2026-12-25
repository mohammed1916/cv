const css = `
.ov2711{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2711 .goal{color:var(--text-dim);font-size:12px}
.ov2711 .stack{display:grid;justify-items:center}
.ov2711 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2711 .grid{display:grid;grid-template-columns:repeat(4,30px);gap:3px}
.ov2711 .c{height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;background:var(--surface2);font-size:12px}
.ov2711 .diag{background:var(--primary-glow);border-color:var(--primary);animation:ov2711-diag 9s infinite}
.ov2711 .cur{outline:2px solid var(--primary);outline-offset:-2px}
.ov2711 .s1{animation:ov2711-s1 9s infinite}
.ov2711 .s2{animation:ov2711-s2 9s infinite}
.ov2711 .s3{animation:ov2711-s3 9s infinite}
@keyframes ov2711-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2711-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2711-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2711-diag{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2711 *{animation:none!important}.ov2711 .s2,.ov2711 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2711" role="img" aria-label="Counting distinct values on the up-left and down-right diagonals of a cell">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">For the highlighted cell, walk the diagonal up and left</div>
        <div className="s2">Walk the diagonal down and right the other way, counting distinct values</div>
        <div className="s3">Store |up-left count − down-right count| in that cell's answer</div>
      </div>
      <div className="grid">
        {[1,2,3,4,2,5,6,7,3,8,9,10,4,11,12,13].map((v, i) => <span key={i} className={`c ${i === 5 ? 'cur' : ''} ${[0,1,4].includes(i) || i === 10 || i === 15 ? 'diag' : ''}`}>{v}</span>)}
      </div>
      <div className="goal">Goal: a matrix where each cell stores its diagonal difference</div>
    </div>
  )
}
