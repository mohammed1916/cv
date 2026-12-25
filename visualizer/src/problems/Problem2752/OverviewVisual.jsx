const css = `
.ov2752{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2752 .goal{color:var(--text-dim);font-size:12px}
.ov2752 .stack{display:grid;justify-items:center}
.ov2752 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2752 .days{display:flex;gap:4px;font-size:12px}
.ov2752 .d{width:44px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2752 .streak{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2752-streak 9s infinite}
.ov2752 .s1{animation:ov2752-s1 9s infinite}
.ov2752 .s2{animation:ov2752-s2 9s infinite}
.ov2752 .s3{animation:ov2752-s3 9s infinite}
@keyframes ov2752-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2752-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2752-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2752-streak{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2752 *{animation:none!important}.ov2752 .s2,.ov2752 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2752" role="img" aria-label="Grouping each customer's consecutive dates into streaks and keeping the longest">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort one customer's active dates</div>
        <div className="s2">Consecutive dates join into one streak; a gap starts a new one</div>
        <div className="s3">Keep the customers whose longest streak equals the overall maximum</div>
      </div>
      <div className="days"><span className="d">d1</span><span className="d streak">d2</span><span className="d streak">d3</span><span className="d">d7</span></div>
      <div className="goal">Goal: the customers with the most transactions on consecutive days</div>
    </div>
  )
}
