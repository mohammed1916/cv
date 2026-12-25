const css = `
.ov2836{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2836 .goal{color:var(--text-dim);font-size:12px}
.ov2836 .stack{display:grid;justify-items:center}
.ov2836 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2836 .ring{display:flex;gap:8px;font-size:12px;align-items:center}
.ov2836 .p{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2836 .hop{color:var(--primary);font-weight:600;animation:ov2836-hop 9s infinite;opacity:.3}
.ov2836 .s1{animation:ov2836-s1 9s infinite}
.ov2836 .s2{animation:ov2836-s2 9s infinite}
.ov2836 .s3{animation:ov2836-s3 9s infinite}
@keyframes ov2836-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2836-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2836-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2836-hop{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2836 *{animation:none!important}.ov2836 .s2,.ov2836 .s3{display:none}.ov2836 .hop{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2836" role="img" aria-label="Passing a ball along receiver links and summing the ids it visits">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each player points to the player who receives the ball next</div>
        <div className="s2">Follow the receivers for k passes, adding each id visited</div>
        <div className="s3">Doubling jumps (2 passes, 4 passes...) make large k fast</div>
      </div>
      <div className="ring"><span className="p">2</span><span className="hop">→</span><span className="p">0</span><span className="hop">→</span><span className="p">1</span></div>
      <div className="goal">Goal: the largest sum of ids over k passes, starting from any player</div>
    </div>
  )
}
