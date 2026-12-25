const css = `
.ov2783{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2783 .goal{color:var(--text-dim);font-size:12px}
.ov2783 .stack{display:grid;justify-items:center}
.ov2783 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2783 .tbl{display:grid;grid-template-columns:70px 80px 80px 90px;gap:3px 8px;font-size:12px}
.ov2783 .tbl b{color:var(--text-dim);font-weight:500}
.ov2783 .wait{color:var(--primary);font-weight:600;opacity:0;animation:ov2783-wait 9s infinite}
.ov2783 .s1{animation:ov2783-s1 9s infinite}
.ov2783 .s2{animation:ov2783-s2 9s infinite}
.ov2783 .s3{animation:ov2783-s3 9s infinite}
@keyframes ov2783-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2783-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2783-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2783-wait{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2783 *{animation:none!important}.ov2783 .s2,.ov2783 .s3{display:none}.ov2783 .wait{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2783" role="img" aria-label="Counting bookings per flight, filling seats to capacity and sending the rest to a waitlist">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Count the bookings for each flight</div>
        <div className="s2">Confirmed seats are the smaller of bookings and capacity</div>
        <div className="s3">Bookings beyond capacity go to the waitlist count</div>
      </div>
      <div className="tbl"><b>flight</b><b>bookings</b><b>capacity</b><b>waitlisted</b><span>F1</span><span>5</span><span>3</span><span>2</span></div>
      <div className="wait">F1: 3 confirmed, 2 waitlisted</div>
      <div className="goal">Goal: for each flight, the confirmed and waitlisted counts</div>
    </div>
  )
}
