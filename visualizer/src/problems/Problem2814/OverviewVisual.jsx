const css = `
.ov2814{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2814 .goal{color:var(--text-dim);font-size:12px}
.ov2814 .stack{display:grid;justify-items:center}
.ov2814 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2814 .grid{display:grid;grid-template-columns:repeat(4,30px);gap:3px;font-size:11px}
.ov2814 .g{height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;background:var(--surface2)}
.ov2814 .wet{background:#7dd3fc33;border-color:#38bdf8}
.ov2814 .me{outline:2px solid var(--primary);outline-offset:-2px;animation:ov2814-me 9s infinite}
.ov2814 .s1{animation:ov2814-s1 9s infinite}
.ov2814 .s2{animation:ov2814-s2 9s infinite}
.ov2814 .s3{animation:ov2814-s3 9s infinite}
@keyframes ov2814-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2814-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2814-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2814-me{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2814 *{animation:none!important}.ov2814 .s2,.ov2814 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2814" role="img" aria-label="Flooding the grid to find each cell's wet minute, then walking the route while every step beats the water">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">One BFS from the water gives each cell the minute it floods</div>
        <div className="s2">The traveller may enter a cell only before it floods</div>
        <div className="s3">A second BFS searches the route under that rule</div>
      </div>
      <div className="grid">
        {Array.from({length: 16}, (_, i) => <span key={i} className={`g ${i < 3 ? 'wet' : ''} ${i === 5 ? 'me' : ''}`}>{i < 3 ? 'W' : '·'}</span>)}
      </div>
      <div className="goal">Goal: the earliest minute to leave the start, or -1 if no safe route exists</div>
    </div>
  )
}
