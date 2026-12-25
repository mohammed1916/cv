const css = `
.ov2760{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2760 .goal{color:var(--text-dim);font-size:12px}
.ov2760 .stack{display:grid;justify-items:center}
.ov2760 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2760 .row{display:flex;gap:5px;font-family:monospace;font-size:13px}
.ov2760 .c{width:30px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2760 .run{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2760-run 9s infinite}
.ov2760 .over{color:var(--text-dim);opacity:.4}
.ov2760 .s1{animation:ov2760-s1 9s infinite}
.ov2760 .s2{animation:ov2760-s2 9s infinite}
.ov2760 .s3{animation:ov2760-s3 9s infinite}
@keyframes ov2760-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2760-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2760-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2760-run{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2760 *{animation:none!important}.ov2760 .s2,.ov2760 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2760" role="img" aria-label="Growing an alternating even-odd run while values stay under the threshold">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start a run at an even value under the threshold</div>
        <div className="s2">Extend while parity alternates and each value stays under the threshold</div>
        <div className="s3">Keep the longest run seen</div>
      </div>
      <div className="row"><span className="c run">2</span><span className="c run">5</span><span className="c run">4</span><span className="c over">9</span></div>
      <div className="goal">Goal: the length of the longest valid even-odd subarray</div>
    </div>
  )
}
