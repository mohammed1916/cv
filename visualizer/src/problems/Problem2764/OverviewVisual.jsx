const css = `
.ov2764{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2764 .goal{color:var(--text-dim);font-size:12px}
.ov2764 .stack{display:grid;justify-items:center}
.ov2764 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2764 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2764 .n{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2764 .open{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2764-open 9s infinite}
.ov2764 .bad{color:var(--primary);font-weight:600;opacity:0;animation:ov2764-bad 9s infinite}
.ov2764 .s1{animation:ov2764-s1 9s infinite}
.ov2764 .s2{animation:ov2764-s2 9s infinite}
.ov2764 .s3{animation:ov2764-s3 9s infinite}
@keyframes ov2764-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2764-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2764-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2764-open{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2764-bad{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2764 *{animation:none!important}.ov2764 .s2,.ov2764 .s3{display:none}.ov2764 .bad{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2764" role="img" aria-label="Checking a preorder list against a stack of open ancestors">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read the node and parent pairs in order, keeping the open path on a stack</div>
        <div className="s2">A new node must be a child of a node still open on the stack</div>
        <div className="s3">A parent already closed, or a third child, rules the order out</div>
      </div>
      <div className="row"><span className="n open">1</span><span className="n open">2</span><span className="n open">3</span><span className="bad">4 under 1 → 1 already closed ✗</span></div>
      <div className="goal">Goal: true only if the order can be the preorder of some binary tree</div>
    </div>
  )
}
