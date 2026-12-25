const css = `
.ov2703{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2703 .goal{color:var(--text-dim);font-size:12px}
.ov2703 .stack{display:grid;justify-items:center}
.ov2703 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2703 .args{display:flex;gap:6px;font-size:12px}
.ov2703 .a{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2703 .a.u{font-style:italic;color:var(--text-dim)}
.ov2703 .count{font-size:20px;font-weight:600;color:var(--primary)}
.ov2703 .s1{animation:ov2703-s1 9s infinite}
.ov2703 .s2{animation:ov2703-s2 9s infinite}
.ov2703 .s3{animation:ov2703-s3 9s infinite}
@keyframes ov2703-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2703-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2703-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov2703 *{animation:none!important}.ov2703 .s2,.ov2703 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2703" role="img" aria-label="Counting arguments, including ones that are undefined">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start the counter at 0</div>
        <div className="s2">Each argument adds one, even when its value is undefined</div>
        <div className="s3">Return the final count</div>
      </div>
      <div className="args"><span className="a">1</span><span className="a">'x'</span><span className="a u">undefined</span></div>
      <div className="count">3</div>
      <div className="goal">Goal: the number of arguments passed, not their values</div>
    </div>
  )
}
