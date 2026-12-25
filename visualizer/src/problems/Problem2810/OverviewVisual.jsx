const css = `
.ov2810{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2810 .goal{color:var(--text-dim);font-size:12px}
.ov2810 .stack{display:grid;justify-items:center}
.ov2810 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2810 .typed{display:flex;gap:3px;font-family:monospace;font-size:15px;min-height:26px}
.ov2810 .c{padding:2px 5px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2810 .rev{color:var(--primary);font-weight:600;animation:ov2810-rev 9s infinite;opacity:.3}
.ov2810 .s1{animation:ov2810-s1 9s infinite}
.ov2810 .s2{animation:ov2810-s2 9s infinite}
.ov2810 .s3{animation:ov2810-s3 9s infinite}
@keyframes ov2810-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2810-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2810-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2810-rev{0%,50%{opacity:.3}60%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2810 *{animation:none!important}.ov2810 .s2,.ov2810 .s3{display:none}.ov2810 .rev{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2810" role="img" aria-label="Typing letters where the i key reverses the text typed so far">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each normal letter is appended to the text</div>
        <div className="s2">Typing the faulty key i reverses everything typed so far</div>
        <div className="s3">Keep the text as it stands after the last key</div>
      </div>
      <div className="typed"><span className="c">s</span><span className="c">t</span><span className="c">r</span><span className="c rev">i</span><span className="c">n</span><span className="c">g</span></div>
      <div className="goal">Goal: the final text after all keys, with each i reversing it</div>
    </div>
  )
}
