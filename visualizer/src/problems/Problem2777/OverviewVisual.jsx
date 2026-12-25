const css = `
.ov2777{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2777 .goal{color:var(--text-dim);font-size:12px}
.ov2777 .stack{display:grid;justify-items:center}
.ov2777 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2777 .row{display:flex;gap:6px;align-items:center;font-size:12px;font-family:monospace}
.ov2777 .d{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2777 .cur{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2777-cur 9s steps(4,end) infinite}
.ov2777 .s1{animation:ov2777-s1 9s infinite}
.ov2777 .s2{animation:ov2777-s2 9s infinite}
.ov2777 .s3{animation:ov2777-s3 9s infinite}
@keyframes ov2777-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2777-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2777-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2777-cur{0%{opacity:1}100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2777 *{animation:none!important}.ov2777 .s2,.ov2777 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2777" role="img" aria-label="Yielding calendar dates one day at a time from a start date toward an end date">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The generator starts at the start date</div>
        <div className="s2">Each step adds one calendar day</div>
        <div className="s3">It stops after the end date</div>
      </div>
      <div className="row"><span className="d">2024-12-30</span><span>→</span><span className="d">2024-12-31</span><span>→</span><span className="d cur">2025-01-01</span></div>
      <div className="goal">Goal: each date from start to end, in order, with month and year rolling over</div>
    </div>
  )
}
