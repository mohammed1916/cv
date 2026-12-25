const css = `
.ov2816{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2816 .goal{color:var(--text-dim);font-size:12px}
.ov2816 .stack{display:grid;justify-items:center}
.ov2816 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2816 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2816 .n{width:30px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2816 .carry{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2816-carry 9s infinite}
.ov2816 .s1{animation:ov2816-s1 9s infinite}
.ov2816 .s2{animation:ov2816-s2 9s infinite}
.ov2816 .s3{animation:ov2816-s3 9s infinite}
@keyframes ov2816-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2816-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2816-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2816-carry{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2816 *{animation:none!important}.ov2816 .s2,.ov2816 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2816" role="img" aria-label="Doubling a number stored in a linked list from its least significant digit, carrying as it goes">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start at the least significant digit</div>
        <div className="s2">Double each digit and add the carry from the digit before</div>
        <div className="s3">Keep the tens as the carry and read the digits back in order</div>
      </div>
      <div className="row"><span className="n">6</span><span>×2 = 12 →</span><span className="n carry">2</span><span>carry 1</span></div>
      <div className="goal">Goal: the doubled number as a linked list, most significant first</div>
    </div>
  )
}
