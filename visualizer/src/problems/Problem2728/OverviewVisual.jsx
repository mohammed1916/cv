const css = `
.ov2728{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2728 .goal{color:var(--text-dim);font-size:12px}
.ov2728 .stack{display:grid;justify-items:center}
.ov2728 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2728 svg{width:200px;height:200px}
.ov2728 .h{fill:var(--surface2);stroke:var(--border)}
.ov2728 .occ{fill:var(--primary);opacity:.35}
.ov2728 .walker{fill:var(--primary);transform-box:view-box;transform-origin:100px 100px;animation:ov2728-walk 9s linear infinite}
.ov2728 text{fill:var(--text);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.ov2728 .s1{animation:ov2728-s1 9s infinite}
.ov2728 .s2{animation:ov2728-s2 9s infinite}
.ov2728 .s3{animation:ov2728-s3 9s infinite}
@keyframes ov2728-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2728-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2728-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2728-walk{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.ov2728 *{animation:none!important}.ov2728 .s2,.ov2728 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2728" role="img" aria-label="Walking once around a circular street and counting occupied houses">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Houses sit on a ring; a pointer starts at the first house</div>
        <div className="s2">Step around the ring once, counting each occupied house</div>
        <div className="s3">Wrap past the last house back to the first</div>
      </div>
      <svg viewBox="0 0 200 200">
        {[0,1,2,3,4,5,6,7].map(i => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2
          const x = 100 + 70 * Math.cos(a), y = 100 + 70 * Math.sin(a)
          return <circle key={i} className={i % 3 === 0 ? 'occ' : 'h'} cx={x} cy={y} r="12" />
        })}
        <circle className="walker" cx="100" cy="30" r="5" />
      </svg>
      <div className="goal">Goal: the number of occupied houses on the street</div>
    </div>
  )
}
