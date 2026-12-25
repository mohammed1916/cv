const css = `
.ov2827{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2827 .goal{color:var(--text-dim);font-size:12px}
.ov2827 .stack{display:grid;justify-items:center}
.ov2827 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2827 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2827 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2827 .diff{color:var(--primary);font-weight:600;animation:ov2827-diff 9s infinite}
.ov2827 .s1{animation:ov2827-s1 9s infinite}
.ov2827 .s2{animation:ov2827-s2 9s infinite}
.ov2827 .s3{animation:ov2827-s3 9s infinite}
@keyframes ov2827-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2827-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2827-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2827-diff{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2827 *{animation:none!important}.ov2827 .s2,.ov2827 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2827" role="img" aria-label="Digit DP counting beautiful integers by even-minus-odd digit difference and remainder modulo k">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk the digits of a bound from the left</div>
        <div className="s2">Track the even-minus-odd difference and the remainder mod k</div>
        <div className="s3">Beautiful means difference 0 and remainder 0 at the end</div>
      </div>
      <div className="row"><span className="c">2</span><span className="c">5</span><span className="c">+1 odd → diff −1</span><span className="diff">state (diff, rem)</span></div>
      <div className="goal">Goal: how many beautiful integers lie in [low, high]</div>
    </div>
  )
}
