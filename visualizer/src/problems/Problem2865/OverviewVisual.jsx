const css = `
.ov2865{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2865 .goal{color:var(--text-dim);font-size:12px}
.ov2865 .stack{display:grid;justify-items:center}
.ov2865 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2865 .towers{display:flex;gap:4px;align-items:flex-end;height:90px}
.ov2865 .t{width:26px;background:var(--surface2);border:1px solid var(--border);border-radius:3px 3px 0 0;font-size:10px;text-align:center}
.ov2865 .peak{background:var(--primary-glow);border-color:var(--primary);animation:ov2865-peak 9s infinite}
.ov2865 .s1{animation:ov2865-s1 9s infinite}
.ov2865 .s2{animation:ov2865-s2 9s infinite}
.ov2865 .s3{animation:ov2865-s3 9s infinite}
@keyframes ov2865-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2865-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2865-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2865-peak{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2865 *{animation:none!important}.ov2865 .s2,.ov2865 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2865" role="img" aria-label="Choosing a peak and taking the largest tower heights that never rise past it">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each tower is a bar with a height limit</div>
        <div className="s2">Pick one peak; every tower to its left and right must not rise above the peak going away from it</div>
        <div className="s3">Sum the heights of the valid mountain for each peak</div>
      </div>
      <div className="towers"><div className="t" style={{height: 30}}>3</div><div className="t" style={{height: 50}}>5</div><div className="t peak" style={{height: 80}}>5</div><div className="t" style={{height: 40}}>4</div><div className="t" style={{height: 20}}>2</div></div>
      <div className="goal">Goal: the maximum sum of a valid mountain of heights</div>
    </div>
  )
}
