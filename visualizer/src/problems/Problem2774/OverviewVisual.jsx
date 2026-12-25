const css = `
.ov2774{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2774 .goal{color:var(--text-dim);font-size:12px}
.ov2774 .stack{display:grid;justify-items:center}
.ov2774 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2774 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2774 .c{width:28px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2774 .mid{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2774-mid 9s infinite}
.ov2774 .s1{animation:ov2774-s1 9s infinite}
.ov2774 .s2{animation:ov2774-s2 9s infinite}
.ov2774 .s3{animation:ov2774-s3 9s infinite}
@keyframes ov2774-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2774-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2774-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2774-mid{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2774 *{animation:none!important}.ov2774 .s2,.ov2774 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2774" role="img" aria-label="Binary search for the first value above the target in a sorted array">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Keep a low and high bound on a sorted array</div>
        <div className="s2">Test the middle: if it is not above the target, move low up; otherwise move high down</div>
        <div className="s3">The low bound is the first index with a larger value</div>
      </div>
      <div className="row"><span className="c">1</span><span className="c">3</span><span className="c mid">5</span><span className="c">8</span><span className="c">9</span></div>
      <div className="goal">Goal: the index of the first element strictly greater than the target</div>
    </div>
  )
}
