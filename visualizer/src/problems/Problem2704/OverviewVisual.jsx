const css = `
.ov2704{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2704 .goal{color:var(--text-dim);font-size:12px}
.ov2704 .stack{display:grid;justify-items:center}
.ov2704 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2704 .row{display:flex;gap:10px;align-items:center;font-size:13px}
.ov2704 .ok{color:var(--primary);font-weight:600;opacity:0;animation:ov2704-ok 9s infinite}
.ov2704 .err{color:var(--text-dim);font-weight:600;opacity:0;animation:ov2704-err 9s infinite}
.ov2704 .s1{animation:ov2704-s1 9s infinite}
.ov2704 .s2{animation:ov2704-s2 9s infinite}
.ov2704 .s3{animation:ov2704-s3 9s infinite}
@keyframes ov2704-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2704-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2704-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2704-ok{0%,40%{opacity:0}48%,50%{opacity:1}55%,100%{opacity:0}}
@keyframes ov2704-err{0%,55%{opacity:0}62%,96%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov2704 *{animation:none!important}.ov2704 .s2,.ov2704 .s3{display:none}.ov2704 .ok{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2704" role="img" aria-label="Comparing a value with toBe and notToBe, throwing on mismatch">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">expect(value) wraps the value being tested</div>
        <div className="s2">toBe(x) compares with strict equality, notToBe(x) with its opposite</div>
        <div className="s3">A failed check throws an error instead of returning</div>
      </div>
      <div className="row"><span>expect(5).toBe(5)</span><span className="ok">→ true</span><span className="err">expect(5).toBe(6) → throws</span></div>
      <div className="goal">Goal: return true on a match, throw "Not Equal" otherwise</div>
    </div>
  )
}
