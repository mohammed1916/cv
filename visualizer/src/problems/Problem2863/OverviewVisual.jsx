const css = `
.ov2863{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2863 .goal{color:var(--text-dim);font-size:12px}
.ov2863 .stack{display:grid;justify-items:center}
.ov2863 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2863 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2863 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2863 .hi{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2863-hi 9s infinite}
.ov2863 .s1{animation:ov2863-s1 9s infinite}
.ov2863 .s2{animation:ov2863-s2 9s infinite}
.ov2863 .s3{animation:ov2863-s3 9s infinite}
@keyframes ov2863-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2863-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2863-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2863-hi{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2863 *{animation:none!important}.ov2863 .s2,.ov2863 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2863" role="img" aria-label="Finding the longest subarray whose first value is strictly greater than its last">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start from each left end and scan from the far right inward</div>
        <div className="s2">Stop at the first right end whose value is smaller than the left value</div>
        <div className="s3">Keep the longest subarray found; its length must be at least two</div>
      </div>
      <div className="row"><span className="c hi">7</span><span>…</span><span className="c hi">3</span></div>
      <div className="goal">Goal: the length of the longest semi-decreasing subarray</div>
    </div>
  )
}
