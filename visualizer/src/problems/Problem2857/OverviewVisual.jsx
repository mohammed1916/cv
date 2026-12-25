const css = `
.ov2857{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2857 .goal{color:var(--text-dim);font-size:12px}
.ov2857 .stack{display:grid;justify-items:center}
.ov2857 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2857 .row{display:flex;gap:8px;align-items:center;font-size:12px;font-family:monospace}
.ov2857 .pt{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2857 .need{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2857-need 9s infinite}
.ov2857 .s1{animation:ov2857-s1 9s infinite}
.ov2857 .s2{animation:ov2857-s2 9s infinite}
.ov2857 .s3{animation:ov2857-s3 9s infinite}
@keyframes ov2857-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2857-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2857-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2857-need{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2857 *{animation:none!important}.ov2857 .s2,.ov2857 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2857" role="img" aria-label="Looking up earlier points that differ by the right amount in both coordinates, using XOR as the partner key">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">For each point, its partner is the earlier point that XORs to the needed key</div>
        <div className="s2">Try every split of k between the two coordinates</div>
        <div className="s3">Count matches in a hash map as you go</div>
      </div>
      <div className="row"><span className="pt">(3, 5)</span><span className="need">partner key → (6, 3)</span></div>
      <div className="goal">Goal: the number of pairs of points whose distance equals k</div>
    </div>
  )
}
