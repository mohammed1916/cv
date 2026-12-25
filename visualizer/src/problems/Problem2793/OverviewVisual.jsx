const css = `
.ov2793{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2793 .goal{color:var(--text-dim);font-size:12px}
.ov2793 .stack{display:grid;justify-items:center}
.ov2793 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2793 .tbl{display:grid;grid-template-columns:60px 90px 110px;gap:3px 8px;font-size:12px}
.ov2793 .tbl b{color:var(--text-dim);font-weight:500}
.ov2793 .first{color:var(--primary);font-weight:600;animation:ov2793-first 9s infinite}
.ov2793 .s1{animation:ov2793-s1 9s infinite}
.ov2793 .s2{animation:ov2793-s2 9s infinite}
.ov2793 .s3{animation:ov2793-s3 9s infinite}
@keyframes ov2793-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2793-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2793-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2793-first{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2793 *{animation:none!important}.ov2793 .s2,.ov2793 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2793" role="img" aria-label="Numbering each flight's bookings by time and labelling the first seats as confirmed">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Order each flight's bookings by time</div>
        <div className="s2">Number the bookings 1, 2, 3 ... within each flight</div>
        <div className="s3">Bookings within the seat limit are confirmed; the rest are not</div>
      </div>
      <div className="tbl"><b>flight</b><b>booking #</b><b>status</b><span>F1</span><span className="first">1</span><span className="first">confirmed</span><span>F1</span><span>2</span><span>confirmed</span></div>
      <div className="goal">Goal: the confirmed status for each booking</div>
    </div>
  )
}
