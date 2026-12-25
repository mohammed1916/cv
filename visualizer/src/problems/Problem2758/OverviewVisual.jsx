const css = `
.ov2758{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2758 .goal{color:var(--text-dim);font-size:12px}
.ov2758 .stack{display:grid;justify-items:center}
.ov2758 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2758 .row{display:flex;gap:8px;align-items:center;font-size:13px;font-family:monospace}
.ov2758 .d{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2758 .next{color:var(--primary);font-weight:600;opacity:0;animation:ov2758-next 9s infinite}
.ov2758 .s1{animation:ov2758-s1 9s infinite}
.ov2758 .s2{animation:ov2758-s2 9s infinite}
.ov2758 .s3{animation:ov2758-s3 9s infinite}
@keyframes ov2758-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2758-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2758-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2758-next{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2758 *{animation:none!important}.ov2758 .s2,.ov2758 .s3{display:none}.ov2758 .next{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2758" role="img" aria-label="Adding one day to a calendar date and rolling over month and year boundaries">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start from the date's year, month and day</div>
        <div className="s2">Add one day; if it passes the last day of the month, roll to the next month</div>
        <div className="s3">December rolls into January of the next year</div>
      </div>
      <div className="row"><span className="d">2024-02-28</span><span>+ 1 day →</span><span className="next">2024-02-29</span></div>
      <div className="goal">Goal: the next calendar day, returned as YYYY-MM-DD</div>
    </div>
  )
}
