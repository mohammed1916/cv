const css = `
.ov2798{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2798 .goal{color:var(--text-dim);font-size:12px}
.ov2798 .stack{display:grid;justify-items:center}
.ov2798 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2798 .rows{display:flex;gap:6px;font-size:12px}
.ov2798 .r{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2798 .ok{border-color:var(--primary);color:var(--primary);animation:ov2798-ok 9s infinite}
.ov2798 .tot{color:var(--primary);font-weight:600;opacity:0;animation:ov2798-tot 9s infinite}
.ov2798 .s1{animation:ov2798-s1 9s infinite}
.ov2798 .s2{animation:ov2798-s2 9s infinite}
.ov2798 .s3{animation:ov2798-s3 9s infinite}
@keyframes ov2798-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2798-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2798-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2798-ok{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2798-tot{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2798 *{animation:none!important}.ov2798 .s2,.ov2798 .s3{display:none}.ov2798 .tot{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2798" role="img" aria-label="Counting employees whose hours reach the target">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read each employee's hours worked</div>
        <div className="s2">Compare each value with the target</div>
        <div className="s3">Count the employees who meet or pass it</div>
      </div>
      <div className="rows"><span className="r ok"><span>7h</span><span>✓</span></span><span className="r"><span>3h</span><span>·</span></span><span className="r ok"><span>9h</span><span>✓</span></span></div>
      <div className="tot">target 6h → 2 employees</div>
      <div className="goal">Goal: the number of employees at or above the target</div>
    </div>
  )
}
