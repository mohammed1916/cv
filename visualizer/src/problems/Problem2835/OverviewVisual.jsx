const css = `
.ov2835{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2835 .goal{color:var(--text-dim);font-size:12px}
.ov2835 .stack{display:grid;justify-items:center}
.ov2835 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2835 .row{display:flex;gap:6px;align-items:center;font-size:12px;font-family:monospace}
.ov2835 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2835 .split{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2835-split 9s infinite}
.ov2835 .s1{animation:ov2835-s1 9s infinite}
.ov2835 .s2{animation:ov2835-s2 9s infinite}
.ov2835 .s3{animation:ov2835-s3 9s infinite}
@keyframes ov2835-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2835-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2835-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2835-split{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2835 *{animation:none!important}.ov2835 .s2,.ov2835 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2835" role="img" aria-label="Building the target bit by bit from the lowest bit, splitting a larger power of two when a bit is missing">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Work from the lowest bit of the target</div>
        <div className="s2">If a bit is missing, split the smallest larger power of two that is available</div>
        <div className="s3">Count the splits and operations needed to build the sum</div>
      </div>
      <div className="row"><span className="c">bit 0 missing</span><span>→ split</span><span className="c split">4 → 2 + 2</span></div>
      <div className="goal">Goal: the fewest operations for a subsequence summing to the target, or -1</div>
    </div>
  )
}
