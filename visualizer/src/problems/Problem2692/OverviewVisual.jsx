const css = `
.ov2692{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2692 .goal{color:var(--text-dim);font-size:12px}
.ov2692 .stack{display:grid;justify-items:center}
.ov2692 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2692 .tree{display:flex;flex-direction:column;align-items:center;gap:6px}
.ov2692 .node{padding:4px 12px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:12px}
.ov2692 .wrap{border-color:var(--primary);animation:ov2692-wrap 9s infinite}
.ov2692 .w1{animation-delay:0s}
.ov2692 .w2{animation-delay:1.2s}
.ov2692 .err{color:var(--primary);font-weight:600;opacity:0;animation:ov2692-err 9s infinite}
.ov2692 .s1{animation:ov2692-s1 9s infinite}
.ov2692 .s2{animation:ov2692-s2 9s infinite}
.ov2692 .s3{animation:ov2692-s3 9s infinite}
@keyframes ov2692-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2692-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2692-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2692-wrap{0%,25%{opacity:.4}35%,100%{opacity:1}}
@keyframes ov2692-err{0%,64%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2692 *{animation:none!important}.ov2692 .s2,.ov2692 .s3{display:none}.ov2692 .err{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2692" role="img" aria-label="Wrapping a nested object so writes are refused">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start at the deepest object and wrap it first</div>
        <div className="s2">Each parent is wrapped after its children, so the whole tree is covered</div>
        <div className="s3">A write through any wrapper is refused with an error</div>
      </div>
      <div className="tree">
        <div className="node wrap w2">root {'{'} child {'}'}</div>
        <div className="node wrap w1">child {'{'} x: 1 {'}'}</div>
        <div className="err">obj.child.x = 5 → refused</div>
      </div>
      <div className="goal">Goal: any nested change throws, and reads still work</div>
    </div>
  )
}
