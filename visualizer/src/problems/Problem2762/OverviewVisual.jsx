const css = `
.ov2762{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2762 .goal{color:var(--text-dim);font-size:12px}
.ov2762 .stack{display:grid;justify-items:center}
.ov2762 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2762 .box{position:relative;width:260px;height:44px}
.ov2762 .arr{display:flex;gap:4px;font-size:12px;font-family:monospace}
.ov2762 .arr span{width:28px;text-align:center;padding:3px 0;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2762 .win{position:absolute;top:0;height:28px;border:2px solid var(--primary);border-radius:4px;animation:ov2762-win 9s ease-in-out infinite}
.ov2762 .s1{animation:ov2762-s1 9s infinite}
.ov2762 .s2{animation:ov2762-s2 9s infinite}
.ov2762 .s3{animation:ov2762-s3 9s infinite}
@keyframes ov2762-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2762-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2762-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2762-win{0%,100%{left:0;width:88px}50%{left:120px;width:112px}}
@media (prefers-reduced-motion: reduce){.ov2762 *{animation:none!important}.ov2762 .s2,.ov2762 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2762" role="img" aria-label="A sliding window kept valid by monotonic max and min deques">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Grow the window's right end one step at a time</div>
        <div className="s2">Two deques hold the window's largest and smallest candidates</div>
        <div className="s3">Shrink from the left while max minus min is too big</div>
      </div>
      <div className="box"><div className="arr"><span>5</span><span>4</span><span>6</span><span>3</span><span>8</span></div><span className="win" /></div>
      <div className="goal">Goal: count all subarrays whose max and min differ by at most 2</div>
    </div>
  )
}
