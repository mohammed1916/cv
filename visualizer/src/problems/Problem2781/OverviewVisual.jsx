const css = `
.ov2781{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2781 .goal{color:var(--text-dim);font-size:12px}
.ov2781 .stack{display:grid;justify-items:center}
.ov2781 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2781 .str{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2781 .c{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2781 .win{position:absolute;top:0;height:30px;border:2px solid var(--primary);border-radius:4px;animation:ov2781-win 9s ease-in-out infinite}
.ov2781 .box{position:relative;height:30px;width:200px}
.ov2781 .s1{animation:ov2781-s1 9s infinite}
.ov2781 .s2{animation:ov2781-s2 9s infinite}
.ov2781 .s3{animation:ov2781-s3 9s infinite}
@keyframes ov2781-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2781-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2781-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2781-win{0%,100%{left:0;width:72px}50%{left:72px;width:72px}}
@media (prefers-reduced-motion: reduce){.ov2781 *{animation:none!important}.ov2781 .s2,.ov2781 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2781" role="img" aria-label="Sliding a window whose left edge jumps past each forbidden string that ends at the current letter">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Move the right end across the string</div>
        <div className="s2">Each forbidden string ending here pushes the left edge past its start</div>
        <div className="s3">The longest gap between the edges is the answer</div>
      </div>
      <div className="box"><div className="str"><span className="c">c</span><span className="c">b</span><span className="c">a</span><span className="c">d</span><span className="c">e</span></div><span className="win" /></div>
      <div className="goal">Goal: the longest substring containing no forbidden string</div>
    </div>
  )
}
