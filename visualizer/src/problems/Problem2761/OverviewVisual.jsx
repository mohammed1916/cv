const css = `
.ov2761{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2761 .goal{color:var(--text-dim);font-size:12px}
.ov2761 .stack{display:grid;justify-items:center}
.ov2761 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2761 .row{display:flex;gap:8px;align-items:center;font-size:13px}
.ov2761 .p{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2761 .hit{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2761-hit 9s infinite}
.ov2761 .s1{animation:ov2761-s1 9s infinite}
.ov2761 .s2{animation:ov2761-s2 9s infinite}
.ov2761 .s3{animation:ov2761-s3 9s infinite}
@keyframes ov2761-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2761-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2761-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2761-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2761 *{animation:none!important}.ov2761 .s2,.ov2761 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2761" role="img" aria-label="Testing each smaller number x and its partner target minus x for primality">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Try each x from 2 up to half the target</div>
        <div className="s2">Check whether both x and target minus x are prime</div>
        <div className="s3">Every passing x gives a pair; the smaller one comes first</div>
      </div>
      <div className="row"><span className="p">x = 3</span><span>+</span><span className="p hit">7</span><span>= 10 ✓ both prime</span></div>
      <div className="goal">Goal: all prime pairs that sum to the target</div>
    </div>
  )
}
