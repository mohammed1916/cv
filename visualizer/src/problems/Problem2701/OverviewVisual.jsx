const css = `
.ov2701{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2701 .goal{color:var(--text-dim);font-size:12px}
.ov2701 .stack{display:grid;justify-items:center}
.ov2701 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2701 .run{display:flex;gap:6px;font-size:12px}
.ov2701 .d{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2701 .up{border-color:var(--primary);color:var(--primary);animation:ov2701-up 9s infinite}
.ov2701 .keep{color:var(--primary);font-weight:600;opacity:0;animation:ov2701-keep 9s infinite}
.ov2701 .s1{animation:ov2701-s1 9s infinite}
.ov2701 .s2{animation:ov2701-s2 9s infinite}
.ov2701 .s3{animation:ov2701-s3 9s infinite}
@keyframes ov2701-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2701-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2701-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2701-up{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2701-keep{0%,60%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2701 *{animation:none!important}.ov2701 .s2,.ov2701 .s3{display:none}.ov2701 .keep{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2701" role="img" aria-label="Finding runs of three days with strictly rising amounts">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Order one customer's transactions by day</div>
        <div className="s2">Mark a day when its amount is higher than the day before</div>
        <div className="s3">Keep runs of three or more rising days</div>
      </div>
      <div className="run"><span className="d">d1 · 40</span><span className="d up">d2 · 55</span><span className="d up">d3 · 70</span><span className="d">d4 · 60</span></div>
      <div className="keep">run d1–d3 kept: 3 rising days</div>
      <div className="goal">Goal: each customer's runs of 3+ strictly increasing amounts</div>
    </div>
  )
}
