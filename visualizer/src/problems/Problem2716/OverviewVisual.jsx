const css = `
.ov2716{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2716 .goal{color:var(--text-dim);font-size:12px}
.ov2716 .stack{display:grid;justify-items:center}
.ov2716 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2716 .str{display:flex;gap:4px;font-family:monospace;font-size:14px}
.ov2716 .c{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2716 .dup{color:var(--text-dim);text-decoration:line-through;animation:ov2716-dup 9s infinite}
.ov2716 .keep{border-color:var(--primary);color:var(--primary);font-weight:600}
.ov2716 .ans{font-size:13px;color:var(--primary);font-weight:600;opacity:0;animation:ov2716-ans 9s infinite}
.ov2716 .s1{animation:ov2716-s1 9s infinite}
.ov2716 .s2{animation:ov2716-s2 9s infinite}
.ov2716 .s3{animation:ov2716-s3 9s infinite}
@keyframes ov2716-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2716-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2716-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2716-dup{0%,30%{opacity:1}40%,100%{opacity:.35}}
@keyframes ov2716-ans{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2716 *{animation:none!important}.ov2716 .s2,.ov2716 .s3{display:none}.ov2716 .ans{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2716" role="img" aria-label="Keeping one copy of each distinct letter">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Scan the string and note each letter the first time it appears</div>
        <div className="s2">Repeats add nothing, since one copy of each letter is enough</div>
        <div className="s3">The answer is the number of distinct letters</div>
      </div>
      <div className="str"><span className="c keep">a</span><span className="c dup">a</span><span className="c keep">b</span><span className="c dup">b</span><span className="c dup">a</span></div>
      <div className="ans">distinct letters: 2</div>
      <div className="goal">Goal: the minimum length after removing repeats</div>
    </div>
  )
}
