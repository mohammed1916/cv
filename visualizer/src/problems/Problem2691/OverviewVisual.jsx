const css = `
.ov2691{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2691 .goal{color:var(--text-dim);font-size:12px}
.ov2691 .stack{display:grid;justify-items:center}
.ov2691 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2691 .pair{display:flex;gap:18px;align-items:flex-start;font-size:12px}
.ov2691 .obj{border:1px solid var(--border);border-radius:6px;background:var(--surface2);padding:6px 8px;min-width:120px}
.ov2691 .obj .k{display:flex;justify-content:space-between;gap:8px}
.ov2691 .obj .k.hit{color:var(--primary);font-weight:600;animation:ov2691-hit 9s infinite}
.ov2691 .copy{border-color:var(--primary);animation:ov2691-copy 9s infinite}
.ov2691 .s1{animation:ov2691-s1 9s infinite}
.ov2691 .s2{animation:ov2691-s2 9s infinite}
.ov2691 .s3{animation:ov2691-s3 9s infinite}
@keyframes ov2691-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2691-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2691-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2691-hit{0%,40%{opacity:.4}55%,100%{opacity:1}}
@keyframes ov2691-copy{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2691 *{animation:none!important}.ov2691 .s2,.ov2691 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2691" role="img" aria-label="Setting a nested path by copying each object on the path">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Original object: a → b → c = 1 stays untouched</div>
        <div className="s2">Copy each object on the path a → b, then set c in the copy</div>
        <div className="s3">Return the new object; the original still reads c = 1</div>
      </div>
      <div className="pair">
        <div className="obj"><div className="k"><span>a</span><span>{'{…}'}</span></div><div className="k copy"><span>b (copy)</span><span>{'{…}'}</span></div><div className="k hit"><span>c</span><span>2</span></div></div>
        <div className="obj"><div className="k"><span>a (original)</span><span>{'{…}'}</span></div><div className="k"><span>b (original)</span><span>{'{…}'}</span></div><div className="k"><span>c</span><span>1</span></div></div>
      </div>
      <div className="goal">Goal: a new object with the change, the old one unchanged</div>
    </div>
  )
}
