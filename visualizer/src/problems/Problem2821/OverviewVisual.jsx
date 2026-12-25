const css = `
.ov2821{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2821 .goal{color:var(--text-dim);font-size:12px}
.ov2821 .stack{display:grid;justify-items:center}
.ov2821 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2821 .tl{position:relative;width:260px;height:44px;border-bottom:1px solid var(--border)}
.ov2821 .p{position:absolute;bottom:0;width:10px;height:10px;border-radius:50%;background:var(--text-dim);left:10%}
.ov2821 .late{background:var(--primary);animation:ov2821-late 9s infinite}
.ov2821 .lbl{font-size:12px;color:var(--text-dim)}
.ov2821 .s1{animation:ov2821-s1 9s infinite}
.ov2821 .s2{animation:ov2821-s2 9s infinite}
.ov2821 .s3{animation:ov2821-s3 9s infinite}
@keyframes ov2821-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2821-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2821-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2821-late{0%,30%{left:10%}60%,100%{left:55%}}
@media (prefers-reduced-motion: reduce){.ov2821 *{animation:none!important}.ov2821 .s2,.ov2821 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2821" role="img" aria-label="Wrapping a value so its promise resolves only after a set delay on a simulated clock">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The promise is created with the value and a delay</div>
        <div className="s2">Nothing resolves before the delay has passed</div>
        <div className="s3">After the delay the same value is delivered</div>
      </div>
      <div className="tl"><span className="p" /><span className="p late" style={{left: '55%'}} /></div>
      <div className="lbl">created at 0 ms · resolves at the delay</div>
      <div className="goal">Goal: the value delivered after the delay, not before</div>
    </div>
  )
}
