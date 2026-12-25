const css = `
.ov2828{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2828 .goal{color:var(--text-dim);font-size:12px}
.ov2828 .stack{display:grid;justify-items:center}
.ov2828 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2828 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2828 .w{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2828 .ini{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2828-ini 9s infinite}
.ov2828 .ok{color:var(--primary);font-weight:600;opacity:0;animation:ov2828-ok 9s infinite}
.ov2828 .s1{animation:ov2828-s1 9s infinite}
.ov2828 .s2{animation:ov2828-s2 9s infinite}
.ov2828 .s3{animation:ov2828-s3 9s infinite}
@keyframes ov2828-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2828-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2828-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2828-ini{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2828-ok{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2828 *{animation:none!important}.ov2828 .s2,.ov2828 .s3{display:none}.ov2828 .ok{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2828" role="img" aria-label="Checking that the first letters of the words spell the string">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take the first letter of each word in order</div>
        <div className="s2">Join those letters into one string</div>
        <div className="s3">Compare it with the given string, character by character</div>
      </div>
      <div className="row"><span className="w ini">P</span><span className="w ini">I</span><span className="w ini">G</span><span className="ok">= "PIG" ✓</span></div>
      <div className="goal">Goal: true when the word initials equal the string exactly</div>
    </div>
  )
}
