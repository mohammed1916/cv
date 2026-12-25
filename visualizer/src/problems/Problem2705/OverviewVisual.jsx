const css = `
.ov2705{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2705 .goal{color:var(--text-dim);font-size:12px}
.ov2705 .stack{display:grid;justify-items:center}
.ov2705 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2705 .list{display:flex;gap:6px;font-size:12px;align-items:center}
.ov2705 .v{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2705 .keep{color:var(--primary);border-color:var(--primary);animation:ov2705-keep 9s infinite}
.ov2705 .drop{text-decoration:line-through;color:var(--text-dim);animation:ov2705-drop 9s infinite}
.ov2705 .s1{animation:ov2705-s1 9s infinite}
.ov2705 .s2{animation:ov2705-s2 9s infinite}
.ov2705 .s3{animation:ov2705-s3 9s infinite}
@keyframes ov2705-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2705-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2705-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2705-keep{0%,30%{opacity:.5}40%,100%{opacity:1}}
@keyframes ov2705-drop{0%,30%{opacity:1}40%,100%{opacity:.4}}
@media (prefers-reduced-motion: reduce){.ov2705 *{animation:none!important}.ov2705 .s2,.ov2705 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2705" role="img" aria-label="Removing falsy values from a nested JSON value">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Visit each item of the list or object in turn</div>
        <div className="s2">Truthy items stay, and nested containers are compacted too</div>
        <div className="s3">null, false, 0 and '' are dropped; empty containers remain</div>
      </div>
      <div className="list"><span className="v keep">"a"</span><span className="v drop">0</span><span className="v keep">{'{ x: 1 }'}</span><span className="v drop">null</span><span className="v drop">false</span></div>
      <div className="goal">Goal: the same structure with only truthy values left</div>
    </div>
  )
}
