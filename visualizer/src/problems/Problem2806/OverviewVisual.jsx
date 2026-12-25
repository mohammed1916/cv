const css = `
.ov2806{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2806 .goal{color:var(--text-dim);font-size:12px}
.ov2806 .stack{display:grid;justify-items:center}
.ov2806 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2806 .track{position:relative;width:260px;height:30px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2806 .tick{position:absolute;top:0;bottom:0;width:1px;background:var(--border)}
.ov2806 .pt{position:absolute;top:-6px;width:12px;height:12px;border-radius:50%;background:var(--primary);left:0;animation:ov2806-pt 9s ease-in-out infinite}
.ov2806 .lbl{font-size:12px;color:var(--text-dim)}
.ov2806 .s1{animation:ov2806-s1 9s infinite}
.ov2806 .s2{animation:ov2806-s2 9s infinite}
.ov2806 .s3{animation:ov2806-s3 9s infinite}
@keyframes ov2806-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2806-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2806-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2806-pt{0%,30%{left:20%}60%,100%{left:62%}}
@media (prefers-reduced-motion: reduce){.ov2806 *{animation:none!important}.ov2806 .s2,.ov2806 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2806" role="img" aria-label="Rounding a purchase to the nearest ten and subtracting it from 100">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A purchase lands on the number line between two tens</div>
        <div className="s2">Round to the nearer ten; a tie goes up</div>
        <div className="s3">Subtract the rounded amount from the starting balance of 100</div>
      </div>
      <div className="track"><span className="tick" style={{left: '0%'}} /><span className="tick" style={{left: '50%'}} /><span className="tick" style={{left: '100%'}} /><span className="pt" /></div>
      <div className="lbl">0 · 10 · 20 — the point moves to the nearer one</div>
      <div className="goal">Goal: the balance left after the rounded purchase</div>
    </div>
  )
}
