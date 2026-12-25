const css = `
.ov2686{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2686 .goal{color:var(--text-dim);font-size:12px}
.ov2686 .stack{display:grid;justify-items:center}
.ov2686 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2686 .row{display:flex;gap:4px;align-items:center;font-size:12px}
.ov2686 .cell{width:50px;padding:3px 0;text-align:center;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2686 .hit{border-color:var(--primary);color:var(--primary);animation:ov2686-hit 9s infinite}
.ov2686 .tally{font-size:14px;font-weight:600;color:var(--primary)}
.ov2686 .bar{width:200px;height:10px;border-radius:5px;border:1px solid var(--border);background:var(--surface2);overflow:hidden}
.ov2686 .fill{height:100%;background:var(--primary);width:0;animation:ov2686-fill 9s ease-in-out infinite}
.ov2686 .s1{animation:ov2686-s1 9s infinite}
.ov2686 .s2{animation:ov2686-s2 9s infinite}
.ov2686 .s3{animation:ov2686-s3 9s infinite}
@keyframes ov2686-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2686-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2686-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2686-hit{0%,30%{background:var(--surface2)}40%,100%{background:var(--primary-glow)}}
@keyframes ov2686-fill{0%,64%{width:0}90%,100%{width:67%}}
@media (prefers-reduced-motion: reduce){.ov2686 *{animation:none!important}.ov2686 .s2,.ov2686 .s3{display:none}.ov2686 .fill{width:67%}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2686" role="img" aria-label="Same-day delivery share for each order date">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Group each order by its order date</div>
        <div className="s2">Immediate = order date equals the preferred delivery date</div>
        <div className="s3">Share = immediate orders ÷ all orders on that date</div>
      </div>
      <div className="row"><span className="cell">Mon 1</span><span className="cell hit">Mon 1</span><span className="cell hit">Mon 1</span></div>
      <div className="row"><span className="cell">Tue 2</span><span className="cell">Tue 3</span><span className="cell hit">Tue 2</span></div>
      <div className="bar"><div className="fill" /></div>
      <div className="goal">Goal: one percentage per order date</div>
    </div>
  )
}
