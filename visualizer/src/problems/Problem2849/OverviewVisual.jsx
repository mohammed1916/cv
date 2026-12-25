const css = `
.ov2849{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2849 .goal{color:var(--text-dim);font-size:12px}
.ov2849 .stack{display:grid;justify-items:center}
.ov2849 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2849 .grid{display:grid;grid-template-columns:repeat(5,28px);gap:3px}
.ov2849 .g{height:28px;border:1px solid var(--border);border-radius:3px;background:var(--surface2)}
.ov2849 .st{background:var(--text-dim);opacity:.4}
.ov2849 .dest{border-color:var(--primary);animation:ov2849-dest 9s infinite}
.ov2849 .s1{animation:ov2849-s1 9s infinite}
.ov2849 .s2{animation:ov2849-s2 9s infinite}
.ov2849 .s3{animation:ov2849-s3 9s infinite}
@keyframes ov2849-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2849-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2849-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2849-dest{0%,30%{background:var(--surface2)}40%,100%{background:var(--primary-glow)}}
@media (prefers-reduced-motion: reduce){.ov2849 *{animation:none!important}.ov2849 .s2,.ov2849 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2849" role="img" aria-label="Checking whether a target cell is reachable in exactly the given time">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start cell and target cell on a grid, with a time limit</div>
        <div className="s2">Distance is the larger of the row and column gaps</div>
        <div className="s3">Reachable when the time is at least that distance, and the time works out exactly</div>
      </div>
      <div className="grid">
        {Array.from({length: 15}, (_, i) => <span key={i} className={`g ${i === 0 ? 'st' : ''} ${i === 12 ? 'dest' : ''}`} />)}
      </div>
      <div className="goal">Goal: true if the target can be reached in exactly t steps</div>
    </div>
  )
}
