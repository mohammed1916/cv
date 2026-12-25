const css = `
.ov2847{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2847 .goal{color:var(--text-dim);font-size:12px}
.ov2847 .stack{display:grid;justify-items:center}
.ov2847 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2847 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2847 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2847 .pk{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2847-pk 9s infinite}
.ov2847 .s1{animation:ov2847-s1 9s infinite}
.ov2847 .s2{animation:ov2847-s2 9s infinite}
.ov2847 .s3{animation:ov2847-s3 9s infinite}
@keyframes ov2847-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2847-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2847-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2847-pk{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2847 *{animation:none!important}.ov2847 .s2,.ov2847 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2847" role="img" aria-label="Peeling off digit factors from 9 down to 2 to build the smallest number with a given digit product">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Divide the target by 9, then 8, down to 2, as many times as possible</div>
        <div className="s2">Each divisor is a digit; leftover above 1 means no answer</div>
        <div className="s3">Sort the digits ascending to form the smallest number</div>
      </div>
      <div className="row"><span className="c pk">36 ÷ 9 = 4</span><span className="c pk">4 ÷ 4 = 1</span><span>→ digits 4, 9 → 49</span></div>
      <div className="goal">Goal: the smallest positive integer whose digits multiply to n, or 0 if none exists</div>
    </div>
  )
}
