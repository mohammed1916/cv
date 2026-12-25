const css = `
.ov2766{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2766 .goal{color:var(--text-dim);font-size:12px}
.ov2766 .stack{display:grid;justify-items:center}
.ov2766 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2766 .row{display:flex;gap:8px;align-items:center;font-size:12px}
.ov2766 .set{display:flex;gap:4px;flex-wrap:wrap;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);max-width:200px}
.ov2766 .m{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
.ov2766 .rm{text-decoration:line-through;opacity:.4;animation:ov2766-rm 9s infinite}
.ov2766 .add{color:var(--primary);font-weight:600;animation:ov2766-add 9s infinite;opacity:.3}
.ov2766 .s1{animation:ov2766-s1 9s infinite}
.ov2766 .s2{animation:ov2766-s2 9s infinite}
.ov2766 .s3{animation:ov2766-s3 9s infinite}
@keyframes ov2766-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2766-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2766-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2766-rm{0%,30%{opacity:1}40%,100%{opacity:.25}}
@keyframes ov2766-add{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2766 *{animation:none!important}.ov2766 .s2,.ov2766 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2766" role="img" aria-label="Moving marbles between positions held in a set">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The set holds the occupied positions</div>
        <div className="s2">A move removes the source position and adds the destination</div>
        <div className="s3">The final sorted set is the answer</div>
      </div>
      <div className="row"><span className="set"><span className="m rm">3</span><span className="m add">7</span><span className="m">5</span></span><span>→ move 3 to 7</span></div>
      <div className="goal">Goal: the sorted list of occupied positions after all moves</div>
    </div>
  )
}
