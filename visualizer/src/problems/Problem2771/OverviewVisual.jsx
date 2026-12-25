const css = `
.ov2771{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2771 .goal{color:var(--text-dim);font-size:12px}
.ov2771 .stack{display:grid;justify-items:center}
.ov2771 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2771 .lanes{display:grid;grid-template-columns:auto repeat(4,34px);gap:4px;font-size:12px;align-items:center}
.ov2771 .lanes span{text-align:center;padding:3px 0;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2771 .lanes b{border:none;background:none;color:var(--text-dim);font-weight:500;text-align:left}
.ov2771 .pick{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2771-pick 9s infinite}
.ov2771 .s1{animation:ov2771-s1 9s infinite}
.ov2771 .s2{animation:ov2771-s2 9s infinite}
.ov2771 .s3{animation:ov2771-s3 9s infinite}
@keyframes ov2771-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2771-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2771-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2771-pick{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2771 *{animation:none!important}.ov2771 .s2,.ov2771 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2771" role="img" aria-label="Tracking the longest non-decreasing run that ends at each index, for each choice of source array">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each index can take its value from either array</div>
        <div className="s2">Extend the run from the previous index if the values stay non-decreasing</div>
        <div className="s3">Keep the longest run seen so far</div>
      </div>
      <div className="lanes"><b>from A</b><span>1</span><span className="pick">2</span><span>3</span><span className="pick">4</span><b>from B</b><span>2</span><span>2</span><span>1</span><span>5</span></div>
      <div className="goal">Goal: the longest non-decreasing subarray built from both arrays</div>
    </div>
  )
}
