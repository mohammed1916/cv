const css = `
.ov2690{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2690 .goal{color:var(--text-dim);font-size:12px}
.ov2690 .stack{display:grid;justify-items:center}
.ov2690 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2690 .flow{display:flex;gap:8px;align-items:center;font-size:12px}
.ov2690 .box{padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
.ov2690 .trap{border-color:var(--primary);color:var(--primary);animation:ov2690-trap 9s infinite}
.ov2690 .name{font-family:monospace;color:var(--primary);opacity:0;animation:ov2690-name 9s infinite}
.ov2690 .s1{animation:ov2690-s1 9s infinite}
.ov2690 .s2{animation:ov2690-s2 9s infinite}
.ov2690 .s3{animation:ov2690-s3 9s infinite}
@keyframes ov2690-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2690-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2690-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2690-trap{0%,30%{opacity:.5}40%,100%{opacity:1}}
@keyframes ov2690-name{0%,55%{opacity:0}62%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2690 *{animation:none!important}.ov2690 .s2,.ov2690 .s3{display:none}.ov2690 .name{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2690" role="img" aria-label="A proxy answers any method name with that name">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start with an empty object wrapped in a Proxy</div>
        <div className="s2">The caller reads any property name, even one never declared</div>
        <div className="s3">The get trap returns a function that returns that name</div>
      </div>
      <div className="flow">
        <span className="box">obj.anything</span>
        <span className="box trap">get trap</span>
        <span className="box">() =&gt; name</span>
      </div>
      <div className="name">obj.anything() → "anything"</div>
      <div className="goal">Goal: every method name answers with itself</div>
    </div>
  )
}
