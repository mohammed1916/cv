const css = `
.ov2830{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2830 .goal{color:var(--text-dim);font-size:12px}
.ov2830 .stack{display:grid;justify-items:center}
.ov2830 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2830 .track{position:relative;width:260px;height:40px;border-bottom:1px solid var(--border)}
.ov2830 .offer{position:absolute;bottom:4px;height:22px;border:2px solid var(--primary);border-radius:4px;animation:ov2830-offer 9s infinite}
.ov2830 .s1{animation:ov2830-s1 9s infinite}
.ov2830 .s2{animation:ov2830-s2 9s infinite}
.ov2830 .s3{animation:ov2830-s3 9s infinite}
@keyframes ov2830-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2830-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2830-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2830-offer{0%,100%{left:5%;width:80px}50%{left:110px;width:90px}}
@media (prefers-reduced-motion: reduce){.ov2830 *{animation:none!important}.ov2830 .s2,.ov2830 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2830" role="img" aria-label="Choosing non-overlapping house ranges to maximise gold, with a table indexed by where each offer ends">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each offer covers a range of houses and pays gold</div>
        <div className="s2">Pick ranges that do not overlap; a table records the best total up to each house</div>
        <div className="s3">For each offer, add its gold to the best total before its start</div>
      </div>
      <div className="track"><span className="offer" /></div>
      <div className="goal">Goal: the most gold from non-overlapping offers</div>
    </div>
  )
}
