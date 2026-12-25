const css = `
.ov2803{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2803 .goal{color:var(--text-dim);font-size:12px}
.ov2803 .stack{display:grid;justify-items:center}
.ov2803 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2803 .row{display:flex;gap:8px;align-items:center;font-size:13px}
.ov2803 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2803 .next{color:var(--primary);font-weight:600;opacity:0;animation:ov2803-next 9s infinite}
.ov2803 .s1{animation:ov2803-s1 9s infinite}
.ov2803 .s2{animation:ov2803-s2 9s infinite}
.ov2803 .s3{animation:ov2803-s3 9s infinite}
@keyframes ov2803-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2803-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2803-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2803-next{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2803 *{animation:none!important}.ov2803 .s2,.ov2803 .s3{display:none}.ov2803 .next{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2803" role="img" aria-label="A generator that keeps the previous factorial and multiplies it by the next integer">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start from 1 and keep the last value</div>
        <div className="s2">Each call multiplies the stored value by the next integer</div>
        <div className="s3">No value is recomputed from scratch</div>
      </div>
      <div className="row"><span className="c">1</span><span>→</span><span className="c">1 × 2 = 2</span><span>→</span><span className="c next">2 × 3 = 6</span></div>
      <div className="goal">Goal: the factorials 1!, 2!, 3! ... yielded one by one</div>
    </div>
  )
}
