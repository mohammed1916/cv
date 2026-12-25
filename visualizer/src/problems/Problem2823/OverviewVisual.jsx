const css = `
.ov2823{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2823 .goal{color:var(--text-dim);font-size:12px}
.ov2823 .stack{display:grid;justify-items:center}
.ov2823 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2823 .tree{display:flex;flex-direction:column;align-items:center;gap:4px;font-family:monospace;font-size:12px}
.ov2823 .k{padding:2px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2823 .keep{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2823-keep 9s infinite}
.ov2823 .drop{text-decoration:line-through;color:var(--text-dim);animation:ov2823-drop 9s infinite}
.ov2823 .s1{animation:ov2823-s1 9s infinite}
.ov2823 .s2{animation:ov2823-s2 9s infinite}
.ov2823 .s3{animation:ov2823-s3 9s infinite}
@keyframes ov2823-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2823-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2823-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2823-keep{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2823-drop{0%,30%{opacity:1}40%,100%{opacity:.4}}
@media (prefers-reduced-motion: reduce){.ov2823 *{animation:none!important}.ov2823 .s2,.ov2823 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2823" role="img" aria-label="Filtering a nested object or array, keeping only accepted values and removing containers left empty">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk the nested structure with the predicate</div>
        <div className="s2">Keep accepted values; drop rejected ones</div>
        <div className="s3">Remove containers left empty; return undefined when nothing remains</div>
      </div>
      <div className="tree"><span className="k keep">{'{ a: 1 }'}</span><span className="k drop">{'{ b: null }'}</span></div>
      <div className="goal">Goal: the filtered structure with empty containers removed</div>
    </div>
  )
}
