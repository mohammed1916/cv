const css = `
.ov2741{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2741 .goal{color:var(--text-dim);font-size:12px}
.ov2741 .stack{display:grid;justify-items:center}
.ov2741 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2741 .perm{display:flex;gap:6px;font-size:13px;align-items:center}
.ov2741 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2741 .ok{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2741-ok 9s infinite}
.ov2741 .s1{animation:ov2741-s1 9s infinite}
.ov2741 .s2{animation:ov2741-s2 9s infinite}
.ov2741 .s3{animation:ov2741-s3 9s infinite}
@keyframes ov2741-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2741-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2741-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2741-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2741 *{animation:none!important}.ov2741 .s2,.ov2741 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2741" role="img" aria-label="Building permutations where neighbours divide one another, with a bitmask of used numbers">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Place numbers one at a time into the permutation</div>
        <div className="s2">Each new number must divide, or be divided by, the one before it</div>
        <div className="s3">Remember which numbers are used and the last one placed</div>
      </div>
      <div className="perm"><span className="c">2</span><span>→</span><span className="c">4</span><span>→</span><span className="c ok">8</span><span>✓</span></div>
      <div className="goal">Goal: the number of valid permutations, modulo 1e9+7</div>
    </div>
  )
}
