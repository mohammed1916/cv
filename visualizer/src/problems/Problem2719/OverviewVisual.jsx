const css = `
.ov2719{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2719 .goal{color:var(--text-dim);font-size:12px}
.ov2719 .stack{display:grid;justify-items:center}
.ov2719 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2719 .digits{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2719 .d{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2719 .tight{border-color:var(--primary);color:var(--primary);animation:ov2719-tight 9s infinite}
.ov2719 .free{animation:ov2719-free 9s infinite}
.ov2719 .s1{animation:ov2719-s1 9s infinite}
.ov2719 .s2{animation:ov2719-s2 9s infinite}
.ov2719 .s3{animation:ov2719-s3 9s infinite}
@keyframes ov2719-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2719-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2719-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2719-tight{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2719-free{0%,50%{opacity:1}60%,100%{opacity:.5}}
@media (prefers-reduced-motion: reduce){.ov2719 *{animation:none!important}.ov2719 .s2,.ov2719 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2719" role="img" aria-label="Digit DP walking the digits of a bound while tracking whether the sum is still tight">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read the bound digit by digit from the left</div>
        <div className="s2">While the prefix matches the bound, the next digit is capped (tight); once below, any digit is free</div>
        <div className="s3">Count the numbers with a digit sum in range, then subtract the lower bound's count</div>
      </div>
      <div className="digits"><span className="d tight">1</span><span className="d tight">2</span><span className="d free">?</span></div>
      <div className="goal">Goal: how many integers in [num1, num2] have a digit sum in [min, max]</div>
    </div>
  )
}
