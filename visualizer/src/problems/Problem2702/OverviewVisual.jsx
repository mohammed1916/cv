const css = `
.ov2702{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2702 .goal{color:var(--text-dim);font-size:12px}
.ov2702 .stack{display:grid;justify-items:center}
.ov2702 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2702 .bar{position:relative;width:240px;height:26px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2702 .mark{position:absolute;top:0;bottom:0;width:2px;background:var(--primary);left:50%;animation:ov2702-mark 9s ease-in-out infinite}
.ov2702 .lbl{font-size:12px;color:var(--text-dim)}
.ov2702 .s1{animation:ov2702-s1 9s infinite}
.ov2702 .s2{animation:ov2702-s2 9s infinite}
.ov2702 .s3{animation:ov2702-s3 9s infinite}
@keyframes ov2702-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2702-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2702-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2702-mark{0%,30%{left:10%}60%,100%{left:55%}}
@media (prefers-reduced-motion: reduce){.ov2702 *{animation:none!important}.ov2702 .s2,.ov2702 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2702" role="img" aria-label="Binary search over the number of operations">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Search range for k: from 0 up to a safe maximum</div>
        <div className="s2">Test the midpoint k: does it give enough operations for every value?</div>
        <div className="s3">If it fits, try smaller k; otherwise try larger k</div>
      </div>
      <div className="bar"><div className="mark" /></div>
      <div className="lbl">lo ... mid ... hi, halving each probe</div>
      <div className="goal">Goal: the smallest number of operations k that works</div>
    </div>
  )
}
