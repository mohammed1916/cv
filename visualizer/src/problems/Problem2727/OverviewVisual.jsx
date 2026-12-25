const css = `
.ov2727{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2727 .goal{color:var(--text-dim);font-size:12px}
.ov2727 .stack{display:grid;justify-items:center}
.ov2727 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2727 .row{display:flex;gap:10px;align-items:center;font-size:13px}
.ov2727 .box{padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace}
.ov2727 .k{color:var(--primary);font-weight:600;opacity:0;animation:ov2727-k 9s infinite}
.ov2727 .s1{animation:ov2727-s1 9s infinite}
.ov2727 .s2{animation:ov2727-s2 9s infinite}
.ov2727 .s3{animation:ov2727-s3 9s infinite}
@keyframes ov2727-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2727-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2727-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2727-k{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2727 *{animation:none!important}.ov2727 .s2,.ov2727 .s3{display:none}.ov2727 .k{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2727" role="img" aria-label="Checking whether an object or array has any own keys or elements">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Arrays are checked by their length</div>
        <div className="s2">Objects are checked by their own key count, and a null value still counts as a key</div>
        <div className="s3">Zero keys means empty</div>
      </div>
      <div className="row"><span className="box">{'{ a: null }'}</span><span className="k">→ 1 key → not empty</span></div>
      <div className="goal">Goal: true only when there is nothing to count</div>
    </div>
  )
}
