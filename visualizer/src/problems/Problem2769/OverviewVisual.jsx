const css = `
.ov2769{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2769 .goal{color:var(--text-dim);font-size:12px}
.ov2769 .stack{display:grid;justify-items:center}
.ov2769 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2769 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2769 .n{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2769 .step{color:var(--primary);font-weight:600;opacity:0;animation:ov2769-step 9s infinite}
.ov2769 .s1{animation:ov2769-s1 9s infinite}
.ov2769 .s2{animation:ov2769-s2 9s infinite}
.ov2769 .s3{animation:ov2769-s3 9s infinite}
@keyframes ov2769-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2769-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2769-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2769-step{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2769 *{animation:none!important}.ov2769 .s2,.ov2769 .s3{display:none}.ov2769 .step{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2769" role="img" aria-label="Each operation raises the largest achievable number by two">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start with num</div>
        <div className="s2">Each operation lets the number rise by 2 while the value drops by 1 in step</div>
        <div className="s3">After t operations the largest reachable number is num + 2t</div>
      </div>
      <div className="row"><span className="n">num = 3</span><span>t = 2</span><span className="step">→ 3 + 2·2 = 7</span></div>
      <div className="goal">Goal: the largest achievable number after t operations</div>
    </div>
  )
}
