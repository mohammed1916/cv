const css = `
.ov2812{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2812 .goal{color:var(--text-dim);font-size:12px}
.ov2812 .stack{display:grid;justify-items:center}
.ov2812 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2812 .grid{display:grid;grid-template-columns:repeat(4,30px);gap:3px}
.ov2812 .g{height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;background:var(--surface2);font-size:11px}
.ov2812 .thief{background:var(--text-dim);color:var(--surface2)}
.ov2812 .safe{animation:ov2812-safe 9s infinite}
.ov2812 .s1{animation:ov2812-s1 9s infinite}
.ov2812 .s2{animation:ov2812-s2 9s infinite}
.ov2812 .s3{animation:ov2812-s3 9s infinite}
@keyframes ov2812-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2812-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2812-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2812-safe{0%,30%{background:var(--surface2)}40%,100%{background:var(--primary-glow)}}
@media (prefers-reduced-motion: reduce){.ov2812 *{animation:none!important}.ov2812 .s2,.ov2812 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2812" role="img" aria-label="Measuring each cell's distance to the nearest thief, then finding the path with the safest weakest cell">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Multi-source BFS: every thief spreads outward, giving each cell its nearest distance</div>
        <div className="s2">Search for a path that keeps the smallest distance along it as large as possible</div>
        <div className="s3">The answer is the largest such minimum</div>
      </div>
      <div className="grid">
        {[0,1,2,3, 1,2,3,2, 2,3,2,1, 3,2,1,0].map((v, i) => <span key={i} className={`g ${i === 0 || i === 15 ? 'thief' : ''} ${[5,6,9,10].includes(i) ? 'safe' : ''}`}>{v}</span>)}
      </div>
      <div className="goal">Goal: the maximum safeness factor of a path from top-left to bottom-right</div>
    </div>
  )
}
