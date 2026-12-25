const css = `
.ov2718{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2718 .goal{color:var(--text-dim);font-size:12px}
.ov2718 .stack{display:grid;justify-items:center}
.ov2718 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2718 .q{display:flex;gap:8px;font-size:12px}
.ov2718 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2718 .seen{border-color:var(--primary);color:var(--primary);animation:ov2718-seen 9s infinite}
.ov2718 .dead{opacity:.35;text-decoration:line-through}
.ov2718 .s1{animation:ov2718-s1 9s infinite}
.ov2718 .s2{animation:ov2718-s2 9s infinite}
.ov2718 .s3{animation:ov2718-s3 9s infinite}
@keyframes ov2718-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2718-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2718-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2718-seen{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2718 *{animation:none!important}.ov2718 .s2,.ov2718 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2718" role="img" aria-label="Processing queries from last to first so only the newest write to each row or column counts">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read the queries from the last one backwards</div>
        <div className="s2">A row or column already seen by a later query is skipped</div>
        <div className="s3">Each unseen row or column adds its remaining cells to the sum</div>
      </div>
      <div className="q"><span className="c dead">row 1 · set 4</span><span className="c seen">row 2 · set 7</span><span className="c dead">col 0 · set 3</span></div>
      <div className="goal">Goal: the final matrix sum after all queries</div>
    </div>
  )
}
