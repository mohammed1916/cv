const css = `
.ov2800{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2800 .goal{color:var(--text-dim);font-size:12px}
.ov2800 .stack{display:grid;justify-items:center}
.ov2800 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2800 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2800 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2800 .ovl{color:var(--primary);font-weight:600;animation:ov2800-ovl 9s infinite}
.ov2800 .s1{animation:ov2800-s1 9s infinite}
.ov2800 .s2{animation:ov2800-s2 9s infinite}
.ov2800 .s3{animation:ov2800-s3 9s infinite}
@keyframes ov2800-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2800-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2800-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2800-ovl{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2800 *{animation:none!important}.ov2800 .s2,.ov2800 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2800" role="img" aria-label="Trying every order of three strings and merging neighbours by their largest overlap">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Try all six orders of the three strings</div>
        <div className="s2">For each order, merge neighbours with their largest overlap</div>
        <div className="s3">Keep the shortest merged result</div>
      </div>
      <div className="row"><span className="c">abc</span><span className="ovl">overlap "c"</span><span className="c">cde</span><span>→ abcde</span></div>
      <div className="goal">Goal: the shortest string containing all three as substrings</div>
    </div>
  )
}
