const css = `
.ov2743{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2743 .goal{color:var(--text-dim);font-size:12px}
.ov2743 .stack{display:grid;justify-items:center}
.ov2743 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2743 .str{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2743 .c{width:22px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2743 .win{position:absolute;top:0;height:30px;border:2px solid var(--primary);border-radius:4px;animation:ov2743-win 9s ease-in-out infinite}
.ov2743 .box{position:relative;height:30px;width:150px}
.ov2743 .cnt{font-size:12px;color:var(--primary);font-weight:600;opacity:0;animation:ov2743-cnt 9s infinite}
.ov2743 .s1{animation:ov2743-s1 9s infinite}
.ov2743 .s2{animation:ov2743-s2 9s infinite}
.ov2743 .s3{animation:ov2743-s3 9s infinite}
@keyframes ov2743-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2743-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2743-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2743-win{0%,100%{left:0;width:66px}50%{left:44px;width:110px}}
@keyframes ov2743-cnt{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2743 *{animation:none!important}.ov2743 .s2,.ov2743 .s3{display:none}.ov2743 .cnt{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2743" role="img" aria-label="Sliding a window over the string and counting valid starts for each right end">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Move the right end one letter at a time</div>
        <div className="s2">The left edge stays past the last repeated letter</div>
        <div className="s3">Each right end adds every valid start in its window</div>
      </div>
      <div className="box"><div className="str"><span className="c">a</span><span className="c">b</span><span className="c">c</span><span className="c">a</span><span className="c">b</span></div><span className="win" /></div>
      <div className="cnt">window "abc" adds 3 substrings</div>
      <div className="goal">Goal: the number of substrings with no repeated letter</div>
    </div>
  )
}
