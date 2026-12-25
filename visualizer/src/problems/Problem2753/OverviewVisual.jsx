const css = `
.ov2753{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2753 .goal{color:var(--text-dim);font-size:12px}
.ov2753 .stack{display:grid;justify-items:center}
.ov2753 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2753 svg{width:220px;height:220px}
.ov2753 .h{fill:var(--surface2);stroke:var(--border)}
.ov2753 .open{fill:var(--primary-glow);stroke:var(--primary);animation:ov2753-open 9s infinite}
.ov2753 .ptr{fill:var(--primary);transform-box:view-box;transform-origin:110px 110px;animation:ov2753-walk 9s linear infinite}
.ov2753 text{fill:var(--text);font-size:9px;text-anchor:middle;dominant-baseline:middle}
.ov2753 .s1{animation:ov2753-s1 9s infinite}
.ov2753 .s2{animation:ov2753-s2 9s infinite}
.ov2753 .s3{animation:ov2753-s3 9s infinite}
@keyframes ov2753-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2753-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2753-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2753-open{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2753-walk{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.ov2753 *{animation:none!important}.ov2753 .s2,.ov2753 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2753" role="img" aria-label="Walking a ring of doors, closing each one, to count houses with only an upper bound known">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each house has a door that is open or shut; you know the number of houses is at most k</div>
        <div className="s2">Step to the next house and read its door; closing it marks that house as seen</div>
        <div className="s3">Keep walking until the ring is known; the count comes from the steps taken</div>
      </div>
      <svg viewBox="0 0 220 220">
        {[0,1,2,3,4,5,6,7].map(i => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2
          const x = 110 + 80 * Math.cos(a), y = 110 + 80 * Math.sin(a)
          return <circle key={i} className={i === 2 || i === 5 ? 'open' : 'h'} cx={x} cy={y} r="14" />
        })}
        <circle className="ptr" cx="110" cy="30" r="4" />
      </svg>
      <div className="goal">Goal: the number of houses in the circular street</div>
    </div>
  )
}
