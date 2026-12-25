const css = `
.ov2871{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2871 .goal{color:var(--text-dim);font-size:12px}
.ov2871 .stack{display:grid;justify-items:center}
.ov2871 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2871 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2871 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2871 .cut{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2871-cut 9s infinite}
.ov2871 .s1{animation:ov2871-s1 9s infinite}
.ov2871 .s2{animation:ov2871-s2 9s infinite}
.ov2871 .s3{animation:ov2871-s3 9s infinite}
@keyframes ov2871-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2871-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2871-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2871-cut{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2871 *{animation:none!important}.ov2871 .s2,.ov2871 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2871" role="img" aria-label="Closing a segment each time the running AND reaches zero">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">If the whole array's AND is nonzero, one segment is best</div>
        <div className="s2">Otherwise carry a running AND and close a segment when it reaches zero</div>
        <div className="s3">Count the closed segments, and the leftover joins the last one</div>
      </div>
      <div className="row"><span className="c">6</span><span className="c">3</span><span className="cut">|</span><span className="c">5</span><span className="c">4</span></div>
      <div className="goal">Goal: the maximum number of segments whose AND values are each zero</div>
    </div>
  )
}
