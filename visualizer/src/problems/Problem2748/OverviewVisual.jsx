const css = `
.ov2748{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2748 .goal{color:var(--text-dim);font-size:12px}
.ov2748 .stack{display:grid;justify-items:center}
.ov2748 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2748 .row{display:flex;gap:8px;align-items:center;font-size:13px}
.ov2748 .n{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2748 .seen{color:var(--text-dim)}
.ov2748 .hit{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2748-hit 9s infinite}
.ov2748 .cnt{color:var(--primary);font-weight:600;opacity:0;animation:ov2748-cnt 9s infinite}
.ov2748 .s1{animation:ov2748-s1 9s infinite}
.ov2748 .s2{animation:ov2748-s2 9s infinite}
.ov2748 .s3{animation:ov2748-s3 9s infinite}
@keyframes ov2748-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2748-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2748-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2748-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2748-cnt{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2748 *{animation:none!important}.ov2748 .s2,.ov2748 .s3{display:none}.ov2748 .cnt{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2748" role="img" aria-label="Counting pairs where a new number's last digit is coprime with earlier first digits">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Keep a tally of first digits seen so far</div>
        <div className="s2">For each new number, look up earlier first digits coprime with its last digit</div>
        <div className="s3">Add those counts to the answer, then record this number's first digit</div>
      </div>
      <div className="row"><span className="n seen">12</span><span className="n hit">31</span><span className="cnt">pairs so far: 1</span></div>
      <div className="goal">Goal: the number of beautiful pairs in the array</div>
    </div>
  )
}
