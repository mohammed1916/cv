const css = `
.ov2730{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2730 .goal{color:var(--text-dim);font-size:12px}
.ov2730 .stack{display:grid;justify-items:center}
.ov2730 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2730 .str{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2730 .c{width:22px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2730 .win{position:absolute;top:0;height:30px;border:2px solid var(--primary);border-radius:4px;animation:ov2730-win 9s ease-in-out infinite}
.ov2730 .box{position:relative;height:30px}
.ov2730 .s1{animation:ov2730-s1 9s infinite}
.ov2730 .s2{animation:ov2730-s2 9s infinite}
.ov2730 .s3{animation:ov2730-s3 9s infinite}
@keyframes ov2730-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2730-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2730-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2730-win{0%,100%{left:0;width:72px}50%{left:90px;width:126px}}
@media (prefers-reduced-motion: reduce){.ov2730 *{animation:none!important}.ov2730 .s2,.ov2730 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2730" role="img" aria-label="A window of at most one equal adjacent pair that slides right and shrinks from the left">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Grow a window to the right while it holds at most one equal adjacent pair</div>
        <div className="s2">When a second equal pair appears, move the left edge past the older pair</div>
        <div className="s3">The longest window seen is the answer</div>
      </div>
      <div className="box"><div className="str"><span className="c">5</span><span className="c">2</span><span className="c">2</span><span className="c">2</span><span className="c">7</span></div><span className="win" /></div>
      <div className="goal">Goal: the longest substring with at most one adjacent equal pair</div>
    </div>
  )
}
