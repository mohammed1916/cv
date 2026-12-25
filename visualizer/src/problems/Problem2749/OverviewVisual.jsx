const css = `
.ov2749{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2749 .goal{color:var(--text-dim);font-size:12px}
.ov2749 .stack{display:grid;justify-items:center}
.ov2749 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2749 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2749 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2749 .ok{color:var(--primary);border-color:var(--primary);font-weight:600;animation:ov2749-ok 9s infinite}
.ov2749 .s1{animation:ov2749-s1 9s infinite}
.ov2749 .s2{animation:ov2749-s2 9s infinite}
.ov2749 .s3{animation:ov2749-s3 9s infinite}
@keyframes ov2749-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2749-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2749-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2749-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2749 *{animation:none!important}.ov2749 .s2,.ov2749 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2749" role="img" aria-label="Trying each number of operations k and checking the leftover fits in k powers of two">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Try k = 1, 2, 3 ... operations</div>
        <div className="s2">After k operations the remainder must split into exactly k powers of two</div>
        <div className="s3">The first k where the remainder's set-bit count fits is the answer</div>
      </div>
      <div className="row"><span className="c">k = 3</span><span className="ok">remainder has 2 set bits ≤ 3 ✓</span></div>
      <div className="goal">Goal: the smallest k that makes num1 zero, or -1</div>
    </div>
  )
}
