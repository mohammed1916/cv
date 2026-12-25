const css = `
.ov2707{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2707 .goal{color:var(--text-dim);font-size:12px}
.ov2707 .stack{display:grid;justify-items:center}
.ov2707 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2707 .str{display:flex;gap:3px;font-family:monospace;font-size:14px}
.ov2707 .ch{width:22px;height:24px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2707 .word{border-color:var(--primary);color:var(--primary);animation:ov2707-word 9s infinite}
.ov2707 .extra{color:var(--text-dim);animation:ov2707-extra 9s infinite}
.ov2707 .s1{animation:ov2707-s1 9s infinite}
.ov2707 .s2{animation:ov2707-s2 9s infinite}
.ov2707 .s3{animation:ov2707-s3 9s infinite}
@keyframes ov2707-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2707-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2707-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2707-word{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2707-extra{0%,30%{opacity:1}40%,100%{opacity:.35}}
@media (prefers-reduced-motion: reduce){.ov2707 *{animation:none!important}.ov2707 .s2,.ov2707 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2707" role="img" aria-label="Covering a string with dictionary words and counting leftover characters">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Dictionary words can be matched anywhere in the string</div>
        <div className="s2">Each prefix keeps the fewest leftover characters so far</div>
        <div className="s3">A word that ends here can reuse the best count from its start</div>
      </div>
      <div className="str"><span className="ch word">l</span><span className="ch word">e</span><span className="ch word">e</span><span className="ch word">t</span><span className="ch extra">x</span><span className="ch extra">y</span></div>
      <div className="goal">Goal: the fewest characters left unused after choosing words</div>
    </div>
  )
}
