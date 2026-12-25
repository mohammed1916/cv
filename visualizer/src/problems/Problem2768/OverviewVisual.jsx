const css = `
.ov2768{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2768 .goal{color:var(--text-dim);font-size:12px}
.ov2768 .stack{display:grid;justify-items:center}
.ov2768 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2768 .grid{display:grid;grid-template-columns:repeat(3,28px);gap:2px}
.ov2768 .g{height:28px;border:1px solid var(--border);border-radius:2px;background:var(--surface2)}
.ov2768 .k{background:var(--text-dim)}
.ov2768 .blk{outline:2px solid var(--primary);outline-offset:-2px;animation:ov2768-blk 9s infinite}
.ov2768 .s1{animation:ov2768-s1 9s infinite}
.ov2768 .s2{animation:ov2768-s2 9s infinite}
.ov2768 .s3{animation:ov2768-s3 9s infinite}
@keyframes ov2768-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2768-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2768-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2768-blk{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2768 *{animation:none!important}.ov2768 .s2,.ov2768 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2768" role="img" aria-label="Sliding a 2 by 2 block over a grid and counting blocks by their number of black cells">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Slide a 2 by 2 block over every position of the grid</div>
        <div className="s2">Count the black cells inside each block</div>
        <div className="s3">Tally how many blocks have 0, 1, 2, 3 and 4 black cells</div>
      </div>
      <div className="grid">
        {[1,0,0,1,1,0,0,0,1].map((v, i) => <span key={i} className={`g ${v ? 'k' : ''} ${[0,1,3,4].includes(i) ? 'blk' : ''}`} />)}
      </div>
      <div className="goal">Goal: the number of 2 by 2 blocks with each black-cell count</div>
    </div>
  )
}
