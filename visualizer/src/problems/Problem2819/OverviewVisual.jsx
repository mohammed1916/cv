const css = `
.ov2819{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2819 .goal{color:var(--text-dim);font-size:12px}
.ov2819 .stack{display:grid;justify-items:center}
.ov2819 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2819 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2819 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2819 .pick{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2819-pick 9s infinite}
.ov2819 .s1{animation:ov2819-s1 9s infinite}
.ov2819 .s2{animation:ov2819-s2 9s infinite}
.ov2819 .s3{animation:ov2819-s3 9s infinite}
@keyframes ov2819-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2819-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2819-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2819-pick{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2819 *{animation:none!important}.ov2819 .s2,.ov2819 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2819" role="img" aria-label="Scoring each chocolate by Bob's share minus Alice's share and keeping the m smallest scores">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each chocolate gets a relative-loss score at the budget</div>
        <div className="s2">Sort the scores from smallest to largest</div>
        <div className="s3">Keep the m smallest; their sum is the minimum loss</div>
      </div>
      <div className="row"><span className="c pick">−3</span><span className="c pick">−1</span><span className="c">2</span><span className="c">5</span></div>
      <div className="goal">Goal: the minimum relative loss after buying m chocolates</div>
    </div>
  )
}
