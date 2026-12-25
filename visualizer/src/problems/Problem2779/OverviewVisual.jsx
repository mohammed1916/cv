const css = `
.ov2779{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2779 .goal{color:var(--text-dim);font-size:12px}
.ov2779 .stack{display:grid;justify-items:center}
.ov2779 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2779 .line{position:relative;width:260px;height:44px;border-bottom:1px solid var(--border)}
.ov2779 .dot{position:absolute;bottom:0;width:10px;height:10px;border-radius:50%;background:var(--text-dim);transform:translateX(-50%)}
.ov2779 .win{position:absolute;bottom:-6px;height:24px;border:2px solid var(--primary);border-radius:10px;animation:ov2779-win 9s ease-in-out infinite}
.ov2779 .s1{animation:ov2779-s1 9s infinite}
.ov2779 .s2{animation:ov2779-s2 9s infinite}
.ov2779 .s3{animation:ov2779-s3 9s infinite}
@keyframes ov2779-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2779-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2779-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2779-win{0%,100%{left:10%;width:90px}50%{left:55%;width:110px}}
@media (prefers-reduced-motion: reduce){.ov2779 *{animation:none!important}.ov2779 .s2,.ov2779 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2779" role="img" aria-label="A window of sorted values with spread at most 2k, sliding to the largest count">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort the values; each can move by k in either direction</div>
        <div className="s2">A window works when its largest minus smallest is at most 2k</div>
        <div className="s3">Slide the window and keep the largest size that works</div>
      </div>
      <div className="line"><span className="dot" style={{left: '10%'}} /><span className="dot" style={{left: '30%'}} /><span className="dot" style={{left: '45%'}} /><span className="dot" style={{left: '70%'}} /><span className="win" /></div>
      <div className="goal">Goal: the largest possible beauty after the operations</div>
    </div>
  )
}
