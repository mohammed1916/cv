const css = `
.ov2868{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2868 .goal{color:var(--text-dim);font-size:12px}
.ov2868 .stack{display:grid;justify-items:center}
.ov2868 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2868 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2868 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2868 .win{color:var(--primary);font-weight:600;animation:ov2868-win 9s infinite}
.ov2868 .s1{animation:ov2868-s1 9s infinite}
.ov2868 .s2{animation:ov2868-s2 9s infinite}
.ov2868 .s3{animation:ov2868-s3 9s infinite}
@keyframes ov2868-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2868-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2868-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2868-win{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2868 *{animation:none!important}.ov2868 .s2,.ov2868 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2868" role="img" aria-label="Memoised game where each player looks for a reply that leaves the opponent with no winning answer">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each position is decided by the last word played</div>
        <div className="s2">A player wins by finding a legal reply that leaves the opponent losing</div>
        <div className="s3">Memoise each word so every state is solved once</div>
      </div>
      <div className="row"><span className="c">word A</span><span>→ reply →</span><span className="c win">opponent loses</span></div>
      <div className="goal">Goal: whether the first player wins with best play</div>
    </div>
  )
}
