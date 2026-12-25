const css = `
.ov2739{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2739 .goal{color:var(--text-dim);font-size:12px}
.ov2739 .stack{display:grid;justify-items:center}
.ov2739 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2739 .tanks{display:flex;gap:24px;align-items:flex-end;font-size:12px}
.ov2739 .tank{width:46px;height:90px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}
.ov2739 .fuel{background:var(--primary);height:60%;animation:ov2739-main 9s ease-in-out infinite}
.ov2739 .aux{background:var(--primary);height:40%;animation:ov2739-aux 9s ease-in-out infinite}
.ov2739 .s1{animation:ov2739-s1 9s infinite}
.ov2739 .s2{animation:ov2739-s2 9s infinite}
.ov2739 .s3{animation:ov2739-s3 9s infinite}
@keyframes ov2739-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2739-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2739-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2739-main{0%,30%{height:60%}60%,100%{height:20%}}
@keyframes ov2739-aux{0%,30%{height:40%}60%,100%{height:10%}}
@media (prefers-reduced-motion: reduce){.ov2739 *{animation:none!important}.ov2739 .s2,.ov2739 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2739" role="img" aria-label="Burning fuel in five-litre steps and topping up from the auxiliary tank">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Main tank and auxiliary tank start with their fuel</div>
        <div className="s2">Every 5 litres burned, 1 litre moves from auxiliary to main if any is left</div>
        <div className="s3">Add up the distance for each full 5 litres burned</div>
      </div>
      <div className="tanks"><div><div className="tank"><div className="fuel" /></div>main</div><div><div className="tank"><div className="aux" /></div>auxiliary</div></div>
      <div className="goal">Goal: total distance driven before the main tank runs dry</div>
    </div>
  )
}
