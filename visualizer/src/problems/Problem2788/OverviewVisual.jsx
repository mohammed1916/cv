const css = `
.ov2788{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2788 .goal{color:var(--text-dim);font-size:12px}
.ov2788 .stack{display:grid;justify-items:center}
.ov2788 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2788 .word{display:flex;gap:4px;align-items:center;font-size:13px;font-family:monospace}
.ov2788 .piece{padding:3px 7px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2788 .cut{color:var(--primary);font-weight:700;animation:ov2788-cut 9s infinite}
.ov2788 .empty{text-decoration:line-through;color:var(--text-dim);opacity:0;animation:ov2788-empty 9s infinite}
.ov2788 .s1{animation:ov2788-s1 9s infinite}
.ov2788 .s2{animation:ov2788-s2 9s infinite}
.ov2788 .s3{animation:ov2788-s3 9s infinite}
@keyframes ov2788-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2788-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2788-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2788-cut{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2788-empty{0%,55%{opacity:0}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2788 *{animation:none!important}.ov2788 .s2,.ov2788 .s3{display:none}.ov2788 .empty{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2788" role="img" aria-label="Splitting words at a separator and dropping empty pieces">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each word is scanned for the separator character</div>
        <div className="s2">Cut the word wherever the separator appears</div>
        <div className="s3">Empty pieces are dropped; the rest keep their order</div>
      </div>
      <div className="word"><span className="piece">a</span><span className="cut">.</span><span className="piece">b</span><span className="cut">.</span><span className="piece empty">·</span></div>
      <div className="goal">Goal: one flat list of non-empty pieces, in order</div>
    </div>
  )
}
