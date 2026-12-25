const css = `
.ov2801{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2801 .goal{color:var(--text-dim);font-size:12px}
.ov2801 .stack{display:grid;justify-items:center}
.ov2801 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2801 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2801 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2801 .ok{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2801-ok 9s infinite}
.ov2801 .s1{animation:ov2801-s1 9s infinite}
.ov2801 .s2{animation:ov2801-s2 9s infinite}
.ov2801 .s3{animation:ov2801-s3 9s infinite}
@keyframes ov2801-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2801-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2801-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2801-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2801 *{animation:none!important}.ov2801 .s2,.ov2801 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2801" role="img" aria-label="Counting stepping numbers with a digit DP that remembers the previous digit">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A stepping number has neighbouring digits one apart</div>
        <div className="s2">The DP remembers the previous digit and whether it is still tight to the bound</div>
        <div className="s3">Count up to each bound and subtract the lower one</div>
      </div>
      <div className="row"><span className="c ok">3</span><span>→</span><span className="c ok">4</span><span>→</span><span className="c ok">3</span><span>✓ stepping</span></div>
      <div className="goal">Goal: how many stepping numbers lie in [low, high], modulo 1e9+7</div>
    </div>
  )
}
