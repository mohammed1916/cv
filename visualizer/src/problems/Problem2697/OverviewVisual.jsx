const css = `
.ov2697{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2697 .goal{color:var(--text-dim);font-size:12px}
.ov2697 .stack{display:grid;justify-items:center}
.ov2697 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2697 .word{display:flex;gap:6px;font-family:monospace;font-size:15px}
.ov2697 .ch{width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2697 .pair{border-color:var(--primary);animation:ov2697-pair 9s infinite}
.ov2697 .fix{color:var(--primary);font-weight:600;animation:ov2697-fix 9s infinite;opacity:0}
.ov2697 .s1{animation:ov2697-s1 9s infinite}
.ov2697 .s2{animation:ov2697-s2 9s infinite}
.ov2697 .s3{animation:ov2697-s3 9s infinite}
@keyframes ov2697-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2697-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2697-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2697-pair{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2697-fix{0%,45%{opacity:0}55%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2697 *{animation:none!important}.ov2697 .s2,.ov2697 .s3{display:none}.ov2697 .fix{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2697" role="img" aria-label="Making a string a palindrome by matching mirrored letters to the smaller one">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Pair each letter with its mirror from the two ends</div>
        <div className="s2">If the pair differs, change both to the smaller letter</div>
        <div className="s3">One change per mismatch gives the fewest edits and the smallest result</div>
      </div>
      <div className="word"><span className="ch pair">e</span><span className="ch">d</span><span className="ch">c</span><span className="ch pair">b</span><span className="ch">a</span></div>
      <div className="fix">pair (e, b): both become b</div>
      <div className="goal">Goal: the lexicographically smallest palindrome with the fewest changes</div>
    </div>
  )
}
