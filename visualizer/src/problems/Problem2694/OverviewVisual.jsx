const css = `
.ov2694{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2694 .goal{color:var(--text-dim);font-size:12px}
.ov2694 .stack{display:grid;justify-items:center}
.ov2694 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2694 .row{display:flex;gap:10px;align-items:center;font-size:12px}
.ov2694 .ev{padding:5px 10px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
.ov2694 .list{display:flex;flex-direction:column;gap:4px;font-size:12px}
.ov2694 .fire{color:var(--primary);animation:ov2694-fire 9s infinite;opacity:.35}
.ov2694 .s1{animation:ov2694-s1 9s infinite}
.ov2694 .s2{animation:ov2694-s2 9s infinite}
.ov2694 .s3{animation:ov2694-s3 9s infinite}
@keyframes ov2694-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2694-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2694-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2694-fire{0%,40%{opacity:.35}50%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2694 *{animation:none!important}.ov2694 .s2,.ov2694 .s3{display:none}.ov2694 .fire{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2694" role="img" aria-label="Emitting an event to every listener subscribed to it">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Listeners subscribe to an event name</div>
        <div className="s2">emit('tick', 3) walks that event's listener list in order</div>
        <div className="s3">Each listener runs with the arguments, and the return values are collected</div>
      </div>
      <div className="row"><span className="ev">'tick'</span><span className="list"><span>listener A(3)</span><span className="fire">listener B(3)</span><span>listener C(3)</span></span></div>
      <div className="goal">Goal: every subscriber for the event runs once, in subscription order</div>
    </div>
  )
}
