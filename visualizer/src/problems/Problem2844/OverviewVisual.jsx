const css = `
.ov2844{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2844 .goal{color:var(--text-dim);font-size:12px}
.ov2844 .stack{display:grid;justify-items:center}
.ov2844 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2844 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2844 .c{width:26px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2844 .gone{text-decoration:line-through;color:var(--text-dim);animation:ov2844-gone 9s infinite}
.ov2844 .s1{animation:ov2844-s1 9s infinite}
.ov2844 .s2{animation:ov2844-s2 9s infinite}
.ov2844 .s3{animation:ov2844-s3 9s infinite}
@keyframes ov2844-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2844-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2844-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2844-gone{0%,30%{opacity:1}40%,100%{opacity:.35}}
@media (prefers-reduced-motion: reduce){.ov2844 *{animation:none!important}.ov2844 .s2,.ov2844 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2844" role="img" aria-label="Deleting the fewest digits so the rest is divisible by 25">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A number is divisible by 25 when it ends in 00, 25, 50 or 75</div>
        <div className="s2">Try each ending and count the digits that must be deleted to reach it</div>
        <div className="s3">A lone 0 also counts; keep the smallest deletion count</div>
      </div>
      <div className="row"><span className="c">2</span><span className="c">5</span><span className="c gone">7</span><span className="c">5</span></div>
      <div className="goal">Goal: the fewest digit deletions so the number is special</div>
    </div>
  )
}
