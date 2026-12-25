const css = `
.ov2825{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2825 .goal{color:var(--text-dim);font-size:12px}
.ov2825 .stack{display:grid;justify-items:center}
.ov2825 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2825 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2825 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2825 .ok{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2825-ok 9s infinite}
.ov2825 .s1{animation:ov2825-s1 9s infinite}
.ov2825 .s2{animation:ov2825-s2 9s infinite}
.ov2825 .s3{animation:ov2825-s3 9s infinite}
@keyframes ov2825-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2825-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2825-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2825-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2825 *{animation:none!important}.ov2825 .s2,.ov2825 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2825" role="img" aria-label="Walking the target string once, accepting each letter as is or advanced one cyclic step">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk the first string once with a pointer into the second</div>
        <div className="s2">A letter matches if it is equal or one cyclic step ahead</div>
        <div className="s3">Advance the pointer on a match; a full match makes it a subsequence</div>
      </div>
      <div className="row"><span className="c ok">a → b</span><span className="c">c</span><span>matches "ab"</span></div>
      <div className="goal">Goal: true if str2 becomes a subsequence after one cyclic increase on some letters</div>
    </div>
  )
}
