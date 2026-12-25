const css = `
.ov2854{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2854 .goal{color:var(--text-dim);font-size:12px}
.ov2854 .stack{display:grid;justify-items:center}
.ov2854 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2854 .row{display:flex;gap:6px;font-size:12px}
.ov2854 .r{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2854 .win{border-color:var(--primary);color:var(--primary);animation:ov2854-win 9s infinite}
.ov2854 .avg{color:var(--primary);font-weight:600;opacity:0;animation:ov2854-avg 9s infinite}
.ov2854 .s1{animation:ov2854-s1 9s infinite}
.ov2854 .s2{animation:ov2854-s2 9s infinite}
.ov2854 .s3{animation:ov2854-s3 9s infinite}
@keyframes ov2854-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2854-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2854-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2854-win{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2854-avg{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2854 *{animation:none!important}.ov2854 .s2,.ov2854 .s3{display:none}.ov2854 .avg{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2854" role="img" aria-label="A three-row window sliding over daily values to compute an average">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Order each user's rows by date</div>
        <div className="s2">A window of the current row and the two before it</div>
        <div className="s3">Average the values in the window for each row</div>
      </div>
      <div className="row"><span className="r win">day 1 · 4</span><span className="r win">day 2 · 6</span><span className="r win">day 3 · 8</span><span className="r">day 4 · 2</span></div>
      <div className="avg">average at day 3: 6</div>
      <div className="goal">Goal: a rolling average for every row, per user</div>
    </div>
  )
}
