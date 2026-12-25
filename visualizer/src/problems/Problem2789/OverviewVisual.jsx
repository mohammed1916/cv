const css = `
.ov2789{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2789 .goal{color:var(--text-dim);font-size:12px}
.ov2789 .stack{display:grid;justify-items:center}
.ov2789 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2789 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2789 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2789 .absorb{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2789-absorb 9s infinite}
.ov2789 .s1{animation:ov2789-s1 9s infinite}
.ov2789 .s2{animation:ov2789-s2 9s infinite}
.ov2789 .s3{animation:ov2789-s3 9s infinite}
@keyframes ov2789-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2789-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2789-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2789-absorb{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2789 *{animation:none!important}.ov2789 .s2,.ov2789 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2789" role="img" aria-label="Scanning from the right and absorbing each value into the block to its right when it is no larger">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Scan from the right end</div>
        <div className="s2">A value no larger than the block to its right is absorbed into it</div>
        <div className="s3">The largest surviving block is the answer</div>
      </div>
      <div className="row"><span className="c">5</span><span className="c absorb">3 + 4 → 7</span><span className="c">9</span></div>
      <div className="goal">Goal: the largest element after all merges</div>
    </div>
  )
}
