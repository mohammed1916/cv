const css = `
.ov2879{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2879 .goal{color:var(--text-dim);font-size:12px}
.ov2879 .stack{display:grid;justify-items:center}
.ov2879 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2879 .tbl{display:flex;flex-direction:column;gap:3px;font-size:12px;font-family:monospace}
.ov2879 .r{display:flex;gap:6px;padding:3px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2879 .keep{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2879-keep 9s infinite}
.ov2879 .s1{animation:ov2879-s1 9s infinite}
.ov2879 .s2{animation:ov2879-s2 9s infinite}
.ov2879 .s3{animation:ov2879-s3 9s infinite}
@keyframes ov2879-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2879-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2879-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2879-keep{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2879 *{animation:none!important}.ov2879 .s2,.ov2879 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2879" role="img" aria-label="Keeping the first three rows of a table in their original order">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read the rows from the top</div>
        <div className="s2">Stop after the third row</div>
        <div className="s3">Keep those rows in their original order</div>
      </div>
      <div className="tbl"><span className="r keep"><span>row 1</span></span><span className="r keep"><span>row 2</span></span><span className="r keep"><span>row 3</span></span><span className="r"><span>row 4 (dropped)</span></span></div>
      <div className="goal">Goal: the first three rows of the table</div>
    </div>
  )
}
