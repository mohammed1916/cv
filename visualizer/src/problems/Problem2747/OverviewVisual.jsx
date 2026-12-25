const css = `
.ov2747{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2747 .goal{color:var(--text-dim);font-size:12px}
.ov2747 .stack{display:grid;justify-items:center}
.ov2747 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2747 .line{position:relative;width:260px;height:56px;border-bottom:1px solid var(--border)}
.ov2747 .req{position:absolute;top:10px;width:8px;height:8px;border-radius:50%;background:var(--text-dim)}
.ov2747 .win{position:absolute;top:0;height:40px;border:2px solid var(--primary);border-radius:4px;animation:ov2747-win 9s ease-in-out infinite}
.ov2747 .cnt{font-size:13px;color:var(--primary);font-weight:600}
.ov2747 .s1{animation:ov2747-s1 9s infinite}
.ov2747 .s2{animation:ov2747-s2 9s infinite}
.ov2747 .s3{animation:ov2747-s3 9s infinite}
@keyframes ov2747-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2747-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2747-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2747-win{0%,100%{left:0;width:90px}50%{left:150px;width:90px}}
@media (prefers-reduced-motion: reduce){.ov2747 *{animation:none!important}.ov2747 .s2,.ov2747 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2747" role="img" aria-label="Sliding a time window and counting servers with no requests in it">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Requests arrive at servers over time</div>
        <div className="s2">For each query, slide the window of the last x seconds ending there</div>
        <div className="s3">Count the servers with no request inside that window</div>
      </div>
      <div className="line"><span className="req" style={{left: 20}} /><span className="req" style={{left: 70}} /><span className="req" style={{left: 200}} /><span className="win" /></div>
      <div className="cnt">zero-request servers in the window: 2</div>
      <div className="goal">Goal: a count for every query time</div>
    </div>
  )
}
